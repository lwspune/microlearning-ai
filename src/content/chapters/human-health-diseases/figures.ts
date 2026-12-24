import type { Figure, FigureElement, Pt } from "../../types.ts";

/**
 * Own drawings for Human Health and Diseases: flowcharts, trees and tables drawn with the book's terms.
 * Steps match the points of the slide each figure sits on. The textbook's pictures are cropped in the concepts.
 */

type Tone = FigureElement["tone"];
type Opt = { step?: number; tone?: Tone };
const r = (v: number) => Math.round(v * 1000) / 1000;
const o = (x?: Opt) => ({ ...(x?.step && { step: x.step }), ...(x?.tone && { tone: x.tone }) });
const box = (at: Pt, w: number, label: string, x?: Opt & { h?: number }): FigureElement => ({ kind: "box", at, w, h: x?.h ?? 0.6, label, ...o(x) });
const arrow = (from: Pt, to: Pt, x?: Opt): FigureElement => ({ kind: "vector", from, to, ...o(x) });
const line = (from: Pt, to: Pt, x?: Opt): FigureElement => ({ kind: "segment", from, to, tone: "muted", ...o(x) });
const text = (at: Pt, label: string, labelAt: FigureElement["labelAt"] = "n", x?: Opt): FigureElement => ({ kind: "label", at, label, labelAt, tone: "muted", ...o(x) });
const fig = (alt: string, h: number, elements: FigureElement[]): Figure => ({ alt, axes: "none", view: { x: [0, 10], y: [0, h] }, elements });

type Cell = string | { label: string; step?: number; tone?: Tone; span?: number };
type Row = { cells: Cell[]; step?: number; tone?: Tone };

/** A table of boxes, centred across the view, its first row's top at `top`. A cell may span columns. */
function table(cols: number[], rows: Row[], top: number, rowH = 0.6, gap = 0.1): FigureElement[] {
  const sum = (ws: number[]) => ws.reduce((a, b) => a + b, 0);
  const x0 = (10 - sum(cols) - gap * (cols.length - 1)) / 2;
  const out: FigureElement[] = [];
  rows.forEach((row, i) => {
    const y = r(top - rowH / 2 - i * (rowH + gap));
    let c = 0;
    for (const cell of row.cells) {
      const cc = typeof cell === "string" ? { label: cell } : cell;
      const span = cc.span ?? 1;
      const left = x0 + sum(cols.slice(0, c)) + gap * c;
      const w = sum(cols.slice(c, c + span)) + gap * (span - 1);
      if (cc.label) out.push(box([r(left + w / 2), y], r(w), cc.label, { step: cc.step ?? row.step, tone: cc.tone ?? row.tone, h: rowH }));
      c += span;
    }
  });
  return out;
}
const head = (...cells: string[]): Row => ({ cells, tone: "muted" });

// ---- C01 Health and disease ---------------------------------------------------------------------------------

export const healthIdea = fig(
  "Health at the top, joined to three boxes: physical, mental and social. A disease box sends arrows up to all three. Below, disease splits into congenital and acquired",
  5.6,
  [
    box([5, 5.0], 2.2, "Health", { step: 1 }),
    line([5, 4.7], [1.8, 4.1], { step: 1 }),
    line([5, 4.7], [5, 4.1], { step: 1 }),
    line([5, 4.7], [8.2, 4.1], { step: 1 }),
    box([1.8, 3.8], 2.6, "Physical", { step: 1 }),
    box([5, 3.8], 2.6, "Mental", { step: 1 }),
    box([8.2, 3.8], 2.6, "Social", { step: 1 }),
    box([5, 2.2], 2.4, "Disease", { step: 2, tone: "bad" }),
    arrow([4.4, 2.5], [2.3, 3.5], { step: 2, tone: "bad" }),
    arrow([5, 2.5], [5, 3.5], { step: 2, tone: "bad" }),
    arrow([5.6, 2.5], [7.7, 3.5], { step: 2, tone: "bad" }),
    line([4.4, 1.9], [3, 1.0], { step: 3 }),
    line([5.6, 1.9], [7, 1.0], { step: 3 }),
    box([3, 0.7], 2.8, "Congenital", { step: 3 }),
    box([7, 0.7], 2.8, "Acquired", { step: 3 }),
  ],
);

/** The tree of disease types. `steps`: congenital, acquired, and the communicable split. `pick`: worked-step highlights. */
export function diseaseTree(alt: string, steps: { cong?: number; acq?: number; split?: number }, pick?: { acq: number; comm: number }): Figure {
  const els: FigureElement[] = [
    box([5, 3.4], 2.4, "Disease"),
    line([4.5, 3.1], [2.5, 2.4], { step: steps.cong }),
    box([2.5, 2.1], 2.8, "Congenital", { step: steps.cong }),
    line([5.5, 3.1], [7.5, 2.4], { step: steps.acq }),
    box([7.5, 2.1], 2.8, "Acquired", { step: steps.acq }),
    line([7.0, 1.8], [4.2, 0.9], { step: steps.split }),
    line([8.0, 1.8], [8.0, 0.9], { step: steps.split }),
    box([4.0, 0.6], 3.0, "Communicable", { step: steps.split }),
    box([8.0, 0.6], 3.8, "Non-communicable", { step: steps.split }),
  ];
  if (pick) els.push(box([7.5, 2.1], 2.8, "Acquired", { step: pick.acq, tone: "good" }), box([4.0, 0.6], 3.0, "Communicable", { step: pick.comm, tone: "good" }));
  return fig(alt, 3.9, els);
}

export const communicableOrNot = fig(
  "Two columns. Communicable: AIDS, malaria, hepatitis B. Non-communicable: cancer, diabetes. Below, two routes: hepatitis B passes by a shared needle to a new host; elephantiasis passes only through a mosquito, where its larvae grow, to a new host",
  6.5,
  [
    box([2.6, 6.0], 4.2, "Communicable", { step: 1, tone: "bad" }),
    box([2.6, 5.2], 3.2, "AIDS", { step: 1, tone: "muted", h: 0.55 }),
    box([2.6, 4.5], 3.2, "Malaria", { step: 1, tone: "muted", h: 0.55 }),
    box([2.6, 3.8], 3.2, "Hepatitis B", { step: 1, tone: "muted", h: 0.55 }),
    box([7.4, 6.0], 4.2, "Non-communicable", { step: 2 }),
    box([7.4, 5.2], 3.2, "Cancer", { step: 2, tone: "muted", h: 0.55 }),
    box([7.4, 4.5], 3.2, "Diabetes", { step: 2, tone: "muted", h: 0.55 }),
    box([1.575, 2.4], 3.05, "Hepatitis B", { step: 3 }),
    arrow([3.1, 2.4], [3.6, 2.4], { step: 3 }),
    box([5.15, 2.4], 3.1, "Shared needle", { step: 3, tone: "bad" }),
    arrow([6.7, 2.4], [7.2, 2.4], { step: 3 }),
    box([8.45, 2.4], 2.5, "New host", { step: 3, tone: "muted" }),
    box([1.575, 1.1], 3.05, "Elephantiasis", { step: 3 }),
    arrow([3.1, 1.1], [3.6, 1.1], { step: 3 }),
    box([5.15, 1.1], 3.1, "In mosquito", { step: 3, tone: "good" }),
    arrow([6.7, 1.1], [7.2, 1.1], { step: 3 }),
    box([8.45, 1.1], 2.5, "New host", { step: 3, tone: "muted" }),
  ],
);

// ---- C02 Malaria, amoebiasis and filariasis --------------------------------------------------------------------

export const protozoanWormIdea = fig(
  "A table: malaria, germ a protozoan, carried by the Anopheles mosquito; filariasis, germ a worm, carried by the Culex mosquito; amoebiasis, germ a protozoan, carried by dirty food and water",
  2.9,
  table(
    [2.6, 2.6, 4.3],
    [
      head("Disease", "Germ", "Carried by"),
      { cells: ["Malaria", { label: "Protozoan", step: 1 }, { label: "Anopheles mosquito", step: 2 }] },
      { cells: ["Filariasis", { label: "Worm", step: 1 }, { label: "Culex mosquito", step: 2 }] },
      { cells: ["Amoebiasis", { label: "Protozoan", step: 1 }, { label: "Dirty food, water", step: 3, tone: "bad" }] },
    ],
    2.85,
  ),
);

export const amoebiasisFilariasis = fig(
  "Amoebiasis, Entamoeba histolytica: faeces to food and water to the mouth and gut. Filariasis: the female Culex passes Wuchereria into the lymph vessels, which are blocked, and the limb swells",
  5.2,
  [
    text([0.15, 4.75], "Amoebiasis: Entamoeba histolytica", "e", { step: 1 }),
    box([1.15, 3.9], 1.9, "Faeces", { step: 1, tone: "bad" }),
    arrow([2.15, 3.9], [3.15, 3.9], { step: 1 }),
    box([4.6, 3.9], 2.8, "Food, water", { step: 1 }),
    arrow([6.05, 3.9], [7.05, 3.9], { step: 1 }),
    box([8.4, 3.9], 2.6, "Mouth, gut", { step: 1 }),
    text([0.15, 2.75], "Filariasis (elephantiasis)", "e", { step: 2 }),
    box([1.55, 1.9], 2.9, "Female Culex", { step: 2 }),
    arrow([3.05, 1.9], [3.6, 1.9], { step: 2 }),
    box([4.9, 1.9], 2.5, "Wuchereria", { step: 2 }),
    arrow([6.2, 1.9], [6.7, 1.9], { step: 2 }),
    box([8.3, 1.9], 3.1, "Lymph vessels", { step: 2 }),
    arrow([8.3, 1.6], [8.3, 0.95], { step: 3 }),
    box([7.6, 0.6], 4.5, "Blocked: limb swells", { step: 3, tone: "bad" }),
  ],
);

// ---- C03 Typhoid, pneumonia, chicken pox and ringworm -------------------------------------------------------------

export const typhoidWorked = fig(
  "Fever of 104 °F and abdominal pain lead to a Widal test that is positive, which points to typhoid",
  2.5,
  [
    box([1.8, 1.8], 3.4, "Fever 104 °F", { tone: "muted" }),
    box([1.8, 0.8], 3.4, "Abdominal pain", { tone: "muted" }),
    arrow([3.55, 1.8], [4.0, 1.45], { step: 1 }),
    arrow([3.55, 0.8], [4.0, 1.15], { step: 1 }),
    box([5.55, 1.3], 3.0, "Widal test +", { step: 1 }),
    arrow([7.1, 1.3], [7.7, 1.3], { step: 1 }),
    box([8.8, 1.3], 2.1, "Typhoid", { step: 1, tone: "good" }),
    text([8.8, 0.95], "high fever", "s", { step: 2 }),
  ],
);

// ---- C04 AIDS and cancer -----------------------------------------------------------------------------------------

export const aidsCancerIdea = fig(
  "Two chains. HIV destroys helper T cells, giving AIDS. A normal cell divides without control, giving cancer",
  2.6,
  [
    box([0.85, 1.85], 1.4, "HIV", { step: 1, tone: "bad" }),
    arrow([1.6, 1.85], [2.15, 1.85], { step: 1 }),
    box([4.9, 1.85], 5.4, "Helper T cells destroyed", { step: 1 }),
    arrow([7.65, 1.85], [8.15, 1.85], { step: 1 }),
    box([9.0, 1.85], 1.6, "AIDS", { step: 1, tone: "bad" }),
    box([1.4, 0.75], 2.6, "Normal cell", { step: 2, tone: "muted" }),
    arrow([2.75, 0.75], [3.2, 0.75], { step: 2 }),
    box([5.65, 0.75], 4.8, "Uncontrolled division", { step: 2 }),
    arrow([8.1, 0.75], [8.4, 0.75], { step: 2 }),
    box([9.2, 0.75], 1.5, "Cancer", { step: 2, tone: "bad" }),
  ],
);

export const elisaWorked = fig(
  "A positive ELISA, which may be a false positive, is followed by a Western blot, which confirms HIV",
  2.0,
  [
    box([1.4, 1.35], 2.4, "ELISA +"),
    text([0.2, 0.55], "may be a false positive", "e", { step: 1 }),
    arrow([2.65, 1.35], [3.25, 1.35], { step: 2 }),
    box([4.8, 1.35], 3.0, "Western blot", { step: 2 }),
    arrow([6.35, 1.35], [6.75, 1.35], { step: 2 }),
    box([8.3, 1.35], 3.0, "Confirms HIV", { step: 2, tone: "good" }),
  ],
);

/** After the textbook's Fig. 10.12 (its crop's labels were too small at phone width). */
const cell = (c: Pt): FigureElement => ({ kind: "ellipse", centre: c, rx: 0.3, ry: 0.17, tone: "muted" });
const cancerCell = (c: Pt, turn: number): FigureElement => ({
  kind: "area",
  tone: "bad",
  points: [0.34, 0.16, 0.3, 0.12, 0.36, 0.15, 0.28, 0.13].map((rad, i): Pt => {
    const a = turn + (i * Math.PI) / 4;
    return [r(c[0] + rad * Math.cos(a)), r(c[1] + rad * Math.sin(a))];
  }),
});
const heading = (at: Pt, label: string): FigureElement => ({ kind: "label", at, label, labelAt: "e" });

export const tumours = fig(
  "Two panels after the textbook's Fig. 10.12. Benign: abnormal cells packed inside a round connective tissue capsule, normal tissue cells around it. Malignant: jagged cancer cells crowding and spreading among the normal tissue cells, with no capsule",
  7.4,
  [
    heading([0.1, 7.05], "Benign"),
    { kind: "circle", centre: [2.6, 5.3], r: 1.1 },
    ...([[2.6, 5.3], [2.05, 5.3], [3.15, 5.3], [2.32, 5.78], [2.88, 5.78], [2.32, 4.82], [2.88, 4.82]] as Pt[]).map(
      (c): FigureElement => ({ kind: "circle", centre: c, r: 0.25, tone: "bad" }),
    ),
    cell([0.6, 6.55]), cell([4.4, 6.6]), cell([0.6, 4.25]), cell([0.8, 5.45]), cell([4.5, 5.35]),
    line([4.75, 6.6], [5.3, 6.6]),
    text([5.4, 6.8], "Normal tissue", "e"),
    text([5.4, 6.4], "cells", "e"),
    line([3.7, 5.65], [5.3, 5.8]),
    text([5.4, 5.8], "Connective tissue", "e"),
    text([5.4, 5.4], "capsule", "e"),
    line([3.1, 4.65], [5.3, 4.4]),
    text([5.4, 4.4], "Abnormal cells", "e"),
    line([0, 3.65], [10, 3.65]),
    heading([0.1, 3.25], "Malignant"),
    ...([[2.5, 1.7, 0.2], [1.95, 2.2, 1.1], [3.05, 2.25, 0.6], [1.6, 1.45, 1.6], [3.3, 1.5, 0.9], [2.45, 1.05, 2.3], [1.85, 0.7, 0.4], [3.25, 0.8, 1.9], [2.6, 2.6, 2.8], [1.2, 2.3, 0.3], [3.9, 2.0, 1.3]] as [number, number, number][]).map(
      ([x, y, a]) => cancerCell([x, y], a),
    ),
    cell([0.6, 2.75]), cell([4.4, 2.9]), cell([0.55, 0.5]), cell([4.4, 0.5]),
    line([4.75, 2.9], [5.3, 2.9]),
    text([5.4, 3.0], "Normal tissue", "e"),
    text([5.4, 2.6], "cells", "e"),
    line([4.25, 1.85], [5.3, 1.6]),
    text([5.4, 1.6], "Cancer cells", "e"),
  ],
);

// ---- C05 Immunity --------------------------------------------------------------------------------------------------

export const immunityIdea = fig(
  "Immunity splits into innate, inborn and nonspecific, and acquired, which develops during life and is specific",
  2.9,
  [
    box([5, 2.4], 2.6, "Immunity", { step: 1 }),
    line([4.4, 2.1], [2.5, 1.4], { step: 2 }),
    box([2.5, 1.1], 2.6, "Innate", { step: 2 }),
    text([2.5, 0.65], "inborn · nonspecific", "s", { step: 2 }),
    line([5.6, 2.1], [7.5, 1.4], { step: 3 }),
    box([7.5, 1.1], 2.6, "Acquired", { step: 3 }),
    text([7.5, 0.65], "develops · specific", "s", { step: 3 }),
  ],
);

export const innateBarriers = fig(
  "A table of innate defences: epithelial surface, skin, mucus and lysozyme; phagocytic cells, which engulf germs; interferons, from virus-infected cells",
  2.9,
  table(
    [4.1, 5.6],
    [
      head("Innate defence", "How it works"),
      { cells: ["Epithelial surface", "Skin, mucus, lysozyme"], step: 1 },
      { cells: ["Phagocytic cells", "Engulf germs"], step: 2 },
      { cells: ["Interferons", "From virus-infected cells"], step: 3 },
    ],
    2.85,
  ),
);

/** Acquired immunity: its features, then active (infection, vaccine) and passive (antiserum, mother's milk). */
export function acquiredTree(alt: string, steps: { features?: number; active?: number; passive?: number }, pickPassive?: number): Figure {
  const els: FigureElement[] = [
    box([5, 4.0], 2.6, "Acquired"),
    text([5, 3.6], "specificity · diversity · memory", "s", { step: steps.features }),
    line([4.2, 2.95], [2.5, 2.3], { step: steps.active }),
    box([2.5, 2.0], 3.0, "Active (own)", { step: steps.active }),
    line([5.8, 2.95], [7.3, 2.3], { step: steps.passive }),
    box([7.3, 2.0], 4.6, "Passive (ready-made)", { step: steps.passive }),
    line([1.9, 1.7], [1.2, 1.0], { step: steps.active }),
    line([3.1, 1.7], [3.35, 1.0], { step: steps.active }),
    box([1.2, 0.7], 2.2, "Infection", { step: steps.active, tone: "muted" }),
    box([3.35, 0.7], 1.8, "Vaccine", { step: steps.active, tone: "muted" }),
    line([6.4, 1.7], [5.55, 1.0], { step: steps.passive }),
    line([8.2, 1.7], [8.35, 1.0], { step: steps.passive }),
    box([5.55, 0.7], 2.2, "Antiserum", { step: steps.passive, tone: "muted" }),
    box([8.35, 0.7], 3.0, "Mother's milk", { step: steps.passive, tone: "muted" }),
  ];
  if (pickPassive) els.push(box([7.3, 2.0], 4.6, "Passive (ready-made)", { step: pickPassive, tone: "good" }));
  return fig(alt, 4.4, els);
}

export const antivenomWorked = fig(
  "Antivenom carries ready-made antibodies, which give passive immunity",
  1.4,
  [
    box([1.2, 0.7], 2.2, "Antivenom"),
    arrow([2.35, 0.7], [2.75, 0.7], { step: 1 }),
    box([5.15, 0.7], 4.7, "Ready-made antibodies", { step: 1 }),
    arrow([7.55, 0.7], [7.9, 0.7], { step: 2 }),
    box([8.9, 0.7], 1.9, "Passive", { step: 2, tone: "good" }),
  ],
);

// ---- C06 B cells and T cells ----------------------------------------------------------------------------------------

export const lymphocyteIdea = fig(
  "A stem cell in the bone marrow gives B cells, which form the humoral system (AMIS), and, by way of the thymus, T cells, which form the cell-mediated system (CMIS). An arrow between B and T cells shows that they cooperate",
  3.9,
  [
    box([5, 3.4], 5.4, "Stem cell (bone marrow)", { step: 1 }),
    line([4.2, 3.1], [2.3, 2.4], { step: 2 }),
    line([5.8, 3.1], [7.4, 2.4], { step: 2 }),
    text([7.55, 2.72], "thymus", "e", { step: 2 }),
    box([2.3, 2.1], 2.0, "B cell", { step: 2 }),
    box([7.4, 2.1], 2.0, "T cell", { step: 2 }),
    line([2.3, 1.8], [2.3, 1.1], { step: 2 }),
    line([7.4, 1.8], [7.4, 1.1], { step: 2 }),
    box([2.3, 0.8], 3.4, "Humoral (AMIS)", { step: 2, tone: "muted" }),
    box([7.4, 0.8], 4.6, "Cell-mediated (CMIS)", { step: 2, tone: "muted" }),
    arrow([6.35, 2.1], [3.35, 2.1], { step: 3, tone: "good" }),
    text([4.85, 2.25], "cooperate", "n", { step: 3 }),
  ],
);

export const bCellFigure = fig(
  "A B cell gives a clone of plasma cells and memory B cells. Plasma cells make antibodies, about 2000 a second. B cells form the humoral system (AMIS)",
  3.9,
  [
    box([1.2, 2.6], 1.9, "B cell", { step: 1 }),
    arrow([2.2, 2.75], [3.1, 3.2], { step: 2 }),
    arrow([2.2, 2.45], [2.9, 2.0], { step: 2 }),
    box([4.6, 3.3], 2.9, "Plasma cells", { step: 2 }),
    box([4.6, 1.9], 3.3, "Memory B cells", { step: 2, tone: "muted" }),
    arrow([6.1, 3.3], [6.95, 3.3], { step: 2 }),
    box([8.3, 3.3], 2.5, "Antibodies", { step: 2, tone: "good" }),
    text([8.3, 2.95], "2000 per second", "s", { step: 2 }),
    box([5, 0.6], 5.0, "Humoral system (AMIS)", { step: 3, tone: "muted" }),
  ],
);

export const tCellFigure = fig(
  "A T cell from the thymus, part of the cell-mediated system, forms a clone of four kinds: helper T cells, which activate B cells; cytotoxic T cells, which kill with perforins; suppressor T cells; and memory T cells",
  3.9,
  [
    box([5, 3.4], 3.6, "T cell (thymus)", { step: 1 }),
    text([6.9, 3.4], "forms CMIS", "e", { step: 1 }),
    line([4.0, 3.1], [1.05, 2.25], { step: 1 }),
    line([4.6, 3.1], [3.475, 2.25], { step: 1 }),
    line([5.4, 3.1], [6.325, 2.25], { step: 1 }),
    line([6.0, 3.1], [8.9, 2.25], { step: 1 }),
    box([1.05, 1.95], 1.9, "Helper T", { step: 1 }),
    box([3.475, 1.95], 2.55, "Cytotoxic T", { step: 1 }),
    box([6.325, 1.95], 2.75, "Suppressor T", { step: 1, tone: "muted" }),
    box([8.9, 1.95], 2.0, "Memory T", { step: 1, tone: "muted" }),
    arrow([1.05, 1.65], [1.05, 1.05], { step: 2 }),
    box([1.4, 0.75], 2.6, "Activates B", { step: 2, tone: "good" }),
    arrow([3.475, 1.65], [3.475, 1.05], { step: 3 }),
    box([4.0, 0.75], 2.2, "Perforins", { step: 3, tone: "bad" }),
  ],
);

export const hivWorked = fig(
  "HIV kills helper T cells, so B cells are not activated, and few antibodies are made",
  2.5,
  [
    box([0.8, 1.9], 1.3, "HIV", { tone: "bad" }),
    arrow([1.5, 1.9], [2.0, 1.9]),
    box([3.8, 1.9], 3.5, "Helper T killed", { tone: "bad" }),
    arrow([5.6, 1.9], [6.15, 1.9], { step: 1 }),
    box([8.0, 1.9], 3.6, "B not activated", { step: 1 }),
    arrow([8.0, 1.6], [8.0, 0.95], { step: 2 }),
    box([8.0, 0.6], 3.4, "Few antibodies", { step: 2, tone: "bad" }),
  ],
);

// ---- C07 Antibodies and blood groups --------------------------------------------------------------------------------

export const bloodGroupTable = fig(
  "After the textbook's Table 10.3: group A has antigen A and antibody b; group B has antigen B and antibody a; group AB has antigens A and B and no antibody; group O has no antigen and antibodies a and b. Below: Rh positive has the D antigen, Rh negative lacks it",
  4.6,
  [
    ...table(
      [2.0, 3.4, 4.0],
      [
        head("Group", "Antigen on RBC", "Antibody in serum"),
        { cells: ["A", "A", "Antibody b"], step: 1 },
        { cells: ["B", "B", "Antibody a"], step: 1 },
        { cells: ["AB", "A and B", "Nil"], step: 2 },
        { cells: ["O", "Nil", "a and b"], step: 2 },
      ],
      4.5,
    ),
    box([2.5, 0.45], 4.8, "Rh +ve: has D antigen", { step: 3, tone: "good" }),
    box([7.45, 0.45], 4.7, "Rh −ve: lacks it", { step: 3, tone: "muted" }),
  ],
);

export const universalDonor = fig(
  "A group O red cell carries no A or B antigen; arrows go from it to recipients of groups A, B, AB and O",
  4.4,
  [
    box([2.0, 2.0], 1.6, "O", { h: 0.8 }),
    text([2.0, 1.45], "no A or B antigen", "s", { step: 1 }),
    text([8.0, 3.95], "recipients", "n", { step: 2 }),
    box([8.0, 3.5], 1.6, "A", { step: 2, tone: "good" }),
    box([8.0, 2.5], 1.6, "B", { step: 2, tone: "good" }),
    box([8.0, 1.5], 1.6, "AB", { step: 2, tone: "good" }),
    box([8.0, 0.5], 1.6, "O", { step: 2, tone: "good" }),
    arrow([2.85, 2.1], [7.15, 3.45], { step: 2 }),
    arrow([2.85, 2.03], [7.15, 2.5], { step: 2 }),
    arrow([2.85, 1.97], [7.15, 1.55], { step: 2 }),
    arrow([2.85, 1.9], [7.15, 0.6], { step: 2 }),
  ],
);

// ---- C08 Drugs and addiction ----------------------------------------------------------------------------------------

export const addictionCycle = fig(
  "A cycle: repeated use, tolerance rises, a higher dose is needed, withdrawal comes if it is stopped, and use goes on; dependence in the middle",
  4.4,
  [
    box([5, 3.7], 2.9, "Repeated use", { step: 1 }),
    arrow([6.5, 3.55], [7.4, 2.95], { step: 1 }),
    box([8.1, 2.6], 3.4, "Tolerance rises", { step: 1 }),
    arrow([7.6, 2.25], [6.45, 1.35], { step: 1 }),
    box([5, 1.0], 2.8, "Higher dose", { step: 1 }),
    arrow([3.55, 1.1], [2.3, 2.25], { step: 1 }),
    box([2.0, 2.6], 2.6, "Withdrawal", { step: 1, tone: "bad" }),
    arrow([2.4, 2.95], [3.5, 3.55], { step: 1 }),
    text([5, 2.4], "dependence", "n", { step: 1 }),
    text([3.15, 1.75], "if stopped", "e", { step: 1 }),
  ],
);

export const drugSources = fig(
  "Plants and their drugs: Papaver somniferum gives morphine, which gives heroin; Cannabis sativa gives charas, ganja and marijuana; Erythroxylum coca gives cocaine; tea and coffee give caffeine",
  3.3,
  [
    box([2.1, 2.9], 4.05, "Papaver somniferum", { step: 1 }),
    arrow([4.15, 2.9], [4.6, 2.9], { step: 1 }),
    box([5.65, 2.9], 2.0, "Morphine", { step: 1, tone: "muted" }),
    arrow([6.7, 2.9], [7.15, 2.9], { step: 1 }),
    box([8.45, 2.9], 2.5, "Heroin", { step: 1, tone: "bad" }),
    box([2.1, 2.1], 4.05, "Cannabis sativa", { step: 2 }),
    arrow([4.15, 2.1], [4.6, 2.1], { step: 2 }),
    box([7.3, 2.1], 5.3, "Charas, ganja, marijuana", { step: 2, tone: "bad" }),
    box([2.1, 1.3], 4.05, "Erythroxylum coca", { step: 3 }),
    arrow([4.15, 1.3], [4.6, 1.3], { step: 3 }),
    box([5.85, 1.3], 2.4, "Cocaine", { step: 3, tone: "bad" }),
    box([2.1, 0.5], 4.05, "Tea, coffee", { step: 3 }),
    arrow([4.15, 0.5], [4.6, 0.5], { step: 3 }),
    box([5.85, 0.5], 2.4, "Caffeine", { step: 3, tone: "muted" }),
  ],
);

export const drugEffects = fig(
  "Smoking harms the lungs: cancer and emphysema. Chronic alcohol harms the liver: cirrhosis. Peer pressure and curiosity draw the young in; counselling and support help",
  2.9,
  [
    box([1.9, 2.4], 3.6, "Smoking", { step: 1 }),
    arrow([3.75, 2.4], [4.25, 2.4], { step: 1 }),
    box([7.0, 2.4], 5.4, "Lungs: cancer, emphysema", { step: 1, tone: "bad" }),
    box([1.9, 1.5], 3.6, "Chronic alcohol", { step: 2 }),
    arrow([3.75, 1.5], [4.25, 1.5], { step: 2 }),
    box([7.0, 1.5], 5.4, "Liver: cirrhosis", { step: 2, tone: "bad" }),
    box([2.8, 0.5], 5.4, "Peer pressure, curiosity", { step: 3, tone: "bad" }),
    box([7.9, 0.5], 4.0, "Counselling helps", { step: 3, tone: "good" }),
  ],
);

export const heroinWorked = fig(
  "Opium from the poppy gives morphine; morphine, chemically changed, gives heroin",
  2.0,
  [
    box([1.65, 0.9], 3.1, "Opium (poppy)"),
    arrow([3.25, 0.9], [3.85, 0.9], { step: 1 }),
    box([5.05, 0.9], 2.3, "Morphine", { step: 1 }),
    arrow([6.25, 0.9], [6.9, 0.9], { step: 2 }),
    text([6.55, 1.35], "chemically changed", "n", { step: 2 }),
    box([8.4, 0.9], 2.9, "Heroin", { step: 2, tone: "bad" }),
  ],
);

// ---- C09 More bacterial and viral diseases ---------------------------------------------------------------------------

export const germsIdea = fig(
  "Two columns: bacteria, tiny living cells, and viruses, which grow only in host cells. An antibiotic points up at the bacteria; it has no effect on viruses",
  4.1,
  [
    box([2.6, 3.6], 4.4, "Bacteria", { step: 1 }),
    box([2.6, 2.7], 4.4, "Tiny living cells", { step: 1, tone: "muted" }),
    box([7.4, 3.6], 4.4, "Viruses", { step: 2 }),
    box([7.4, 2.7], 4.4, "Grow in host cells", { step: 2, tone: "muted" }),
    box([2.6, 0.9], 2.6, "Antibiotic", { step: 3, tone: "good" }),
    arrow([2.6, 1.2], [2.6, 2.35], { step: 3, tone: "good" }),
    text([7.4, 0.9], "no effect on viruses", "n", { step: 3 }),
  ],
);

export const bacterialTable = fig(
  "A table of bacterial diseases: TB, Mycobacterium tuberculosis, droplets, lungs, with the Mantoux test and BCG vaccine; cholera, Vibrio cholerae, food and water; syphilis, Treponema pallidum, sexual contact; peptic ulcer, Helicobacter pylori, stomach sores; tooth decay, Streptococcus mutans, sugar to acid",
  5.0,
  table(
    [2.8, 3.5, 3.4],
    [
      head("Disease", "Bacterium", "Spread, harm"),
      { cells: ["TB", "M. tuberculosis", "Droplets, lungs"], step: 1 },
      { cells: ["", { label: "Mantoux test, BCG vaccine", span: 2, tone: "muted" }], step: 2 },
      { cells: ["Cholera", "V. cholerae", "Food, water"], step: 3 },
      { cells: ["Syphilis", "T. pallidum", "Sexual contact"], step: 4 },
      { cells: ["Peptic ulcer", "H. pylori", "Stomach sores"], step: 5 },
      { cells: ["Tooth decay", "S. mutans", "Sugar → acid"], step: 6 },
    ],
    4.95,
    0.6,
    0.08,
  ),
);

export const polioRabiesMeasles = fig(
  "A table: polio enters by the mouth and attacks spinal cord nerves, prevented by oral polio drops; rabies enters by an animal bite and attacks the brain, also called hydrophobia as swallowing hurts; measles spreads by droplets and gives fever and a red rash",
  4.3,
  table(
    [2.4, 3.0, 4.2],
    [
      head("Disease", "Enters by", "Attacks"),
      { cells: ["Polio", "Mouth", "Spinal cord nerves"], step: 1 },
      { cells: ["", { label: "Oral polio drops prevent it", span: 2, tone: "good" }], step: 2 },
      { cells: ["Rabies", "Animal bite", "Brain"], step: 3 },
      { cells: ["", { label: "Hydrophobia: swallowing hurts", span: 2, tone: "muted" }], step: 4 },
      { cells: ["Measles", "Droplets", "Fever, red rash"], step: 5 },
    ],
    4.25,
    0.6,
    0.1,
  ),
);

export const dengueSmallpox = fig(
  "A mosquito bite passes the dengue virus, giving fever and a rash; the platelets fall, and the patient may bleed. Smallpox, the variola virus, is not chicken pox, the varicella virus; the WHO declared smallpox eradicated in 1980",
  4.8,
  [
    box([1.6, 4.3], 3.0, "Mosquito bite", { step: 1 }),
    arrow([3.15, 4.3], [3.6, 4.3], { step: 1 }),
    box([5.05, 4.3], 2.8, "Dengue virus", { step: 1, tone: "bad" }),
    arrow([6.5, 4.3], [6.95, 4.3], { step: 1 }),
    box([8.4, 4.3], 2.8, "Fever, rash", { step: 1, tone: "muted" }),
    arrow([5.05, 4.0], [5.05, 3.3], { step: 2 }),
    box([5.05, 3.0], 3.4, "Platelets fall", { step: 2, tone: "bad" }),
    arrow([6.8, 3.0], [7.25, 3.0], { step: 2 }),
    box([8.4, 3.0], 2.2, "Bleeding", { step: 2, tone: "bad" }),
    box([2.05, 1.7], 3.9, "Smallpox: variola", { step: 3 }),
    text([4.46, 1.45], "≠", "n", { step: 3 }),
    box([7.4, 1.7], 4.95, "Chicken pox: varicella", { step: 3, tone: "muted" }),
    arrow([2.4, 1.4], [2.4, 0.8], { step: 4 }),
    box([2.4, 0.5], 4.6, "WHO: eradicated 1980", { step: 4, tone: "good" }),
  ],
);

export const hepatitisFigure = fig(
  "Hepatitis means an inflamed liver, which gives jaundice. Food and water carry the hepatitis A virus; blood, needles and sex carry the hepatitis B virus; both reach the liver",
  3.5,
  [
    box([5, 0.7], 3.4, "Liver inflamed", { step: 1, tone: "bad" }),
    arrow([6.75, 0.7], [7.45, 0.7], { step: 1 }),
    box([8.6, 0.7], 2.2, "Jaundice", { step: 1, tone: "bad" }),
    box([2.4, 3.0], 3.0, "Food, water", { step: 2 }),
    arrow([2.4, 2.7], [2.4, 2.35], { step: 2 }),
    box([2.4, 2.0], 2.8, "Hepatitis A", { step: 2 }),
    arrow([2.9, 1.7], [4.2, 1.05], { step: 2 }),
    box([7.6, 3.0], 4.4, "Blood, needles, sex", { step: 3 }),
    arrow([7.6, 2.7], [7.6, 2.35], { step: 3 }),
    box([7.6, 2.0], 2.8, "Hepatitis B", { step: 3 }),
    arrow([7.1, 1.7], [5.8, 1.05], { step: 3 }),
  ],
);

export const antibioticVirus = fig(
  "An antibiotic acts on a bacterium, which has a cell wall, but fails on a virus, which has none. Antibiotics treat TB, cholera and syphilis, not colds, measles or dengue. Antibodies are made by our own white blood cells. Vaccines prevent many viral diseases",
  5.5,
  [
    box([5, 5.0], 2.6, "Antibiotic", { step: 1, tone: "good" }),
    arrow([4.3, 4.7], [3.2, 4.25], { step: 1, tone: "good" }),
    arrow([5.7, 4.7], [6.8, 4.25], { step: 2, tone: "bad" }),
    box([2.5, 3.9], 3.6, "Bacterium", { step: 1 }),
    box([2.5, 3.1], 3.6, "Has cell wall", { step: 1, tone: "muted" }),
    box([7.5, 3.9], 3.6, "Virus", { step: 2 }),
    box([7.5, 3.1], 3.6, "No cell wall", { step: 2, tone: "muted" }),
    box([2.5, 2.0], 4.7, "TB, cholera, syphilis", { step: 3, tone: "good" }),
    box([7.5, 2.0], 4.9, "Colds, measles, dengue", { step: 3, tone: "bad" }),
    box([2.5, 0.9], 4.6, "Antibodies: our WBCs", { step: 4, tone: "muted" }),
    box([7.5, 0.9], 3.8, "Vaccines prevent", { step: 5, tone: "good" }),
  ],
);

export const waterborneFigure = fig(
  "Faeces contaminate water and food, which reach the mouth: cholera, typhoid and hepatitis A. Malaria comes by a mosquito bite and is not waterborne. Clean water and sanitation prevent the waterborne diseases",
  4.3,
  [
    box([1.1, 3.8], 1.9, "Faeces", { step: 1, tone: "bad" }),
    arrow([2.1, 3.8], [2.6, 3.8], { step: 1 }),
    box([4.0, 3.8], 2.7, "Water, food", { step: 1 }),
    arrow([5.4, 3.8], [5.95, 3.8], { step: 1 }),
    box([6.9, 3.8], 1.8, "Mouth", { step: 1 }),
    box([1.6, 2.6], 2.4, "Cholera", { step: 2 }),
    box([4.4, 2.6], 2.4, "Typhoid", { step: 2 }),
    box([7.4, 2.6], 2.8, "Hepatitis A", { step: 2 }),
    box([3.0, 1.4], 5.0, "Malaria: mosquito bite", { step: 3, tone: "bad" }),
    text([5.7, 1.4], "not waterborne", "e", { step: 3 }),
    box([5, 0.4], 5.3, "Clean water, sanitation", { step: 4, tone: "good" }),
  ],
);

export const hepatitisWorked = fig(
  "Roadside water leads to hepatitis A, and an unsterilised needle to hepatitis B; both give jaundice",
  3.0,
  [
    box([8.9, 1.8], 2.0, "Jaundice", { step: 1, tone: "bad" }),
    box([1.8, 2.4], 3.4, "Roadside water", { tone: "muted" }),
    arrow([3.55, 2.4], [4.35, 2.4], { step: 2 }),
    box([5.8, 2.4], 2.8, "Hepatitis A", { step: 2 }),
    arrow([7.25, 2.3], [7.85, 2.0], { step: 2 }),
    box([1.9, 1.2], 3.6, "Unsterile needle", { tone: "muted" }),
    arrow([3.75, 1.2], [4.35, 1.2], { step: 3 }),
    box([5.8, 1.2], 2.8, "Hepatitis B", { step: 3 }),
    arrow([7.25, 1.3], [7.85, 1.6], { step: 3 }),
  ],
);

// ---- C10 Protozoan diseases and their vectors -----------------------------------------------------------------------

export const vectorIdea = fig(
  "The female Anopheles, the vector, carries Plasmodium, the pathogen, which causes malaria, the disease. Other vectors: the sandfly and the tsetse fly",
  4.3,
  [
    box([5, 3.8], 5.5, "Vector: female Anopheles", { step: 2 }),
    arrow([5, 3.5], [5, 2.85], { step: 2 }),
    text([5.2, 3.17], "carries", "e", { step: 3 }),
    box([5, 2.55], 4.6, "Pathogen: Plasmodium", { step: 1, tone: "bad" }),
    arrow([5, 2.25], [5, 1.6], { step: 1 }),
    text([5.2, 1.92], "causes", "e", { step: 3 }),
    box([5, 1.3], 3.8, "Disease: malaria", { step: 1 }),
    box([5, 0.35], 7.6, "Other vectors: sandfly, tsetse fly", { step: 4, tone: "muted" }),
  ],
);

export const kalaAzarFigure = fig(
  "The sandfly, Phlebotomus, passes Leishmania donovani. Symptoms: long fever, a big spleen and liver, dark skin. Leishmania splits in two by binary fission",
  4.1,
  [
    box([2.5, 3.6], 4.8, "Sandfly (Phlebotomus)", { step: 2 }),
    arrow([4.95, 3.6], [5.55, 3.6], { step: 2 }),
    box([7.75, 3.6], 4.3, "Leishmania donovani", { step: 1, tone: "bad" }),
    box([1.4, 2.4], 2.5, "Long fever", { step: 3, tone: "muted" }),
    box([4.85, 2.4], 3.9, "Big spleen, liver", { step: 3, tone: "muted" }),
    box([8.4, 2.4], 2.4, "Dark skin", { step: 3, tone: "muted" }),
    { kind: "circle", centre: [1.2, 0.8], r: 0.45, step: 4 },
    arrow([1.8, 0.8], [3.0, 0.8], { step: 4 }),
    { kind: "circle", centre: [3.7, 0.8], r: 0.45, step: 4 },
    { kind: "circle", centre: [4.7, 0.8], r: 0.45, step: 4 },
    text([5.4, 0.8], "binary fission", "e", { step: 4 }),
  ],
);

export const sleepingSicknessFigure = fig(
  "The tsetse fly, Glossina, passes Trypanosoma brucei; found in tropical Africa; the parasite goes from the blood to the brain, and the patient becomes very sleepy",
  3.9,
  [
    box([2.5, 3.4], 4.8, "Tsetse fly (Glossina)", { step: 2 }),
    arrow([4.95, 3.4], [5.5, 3.4], { step: 2 }),
    box([7.7, 3.4], 4.3, "Trypanosoma brucei", { step: 1, tone: "bad" }),
    text([5, 2.2], "found in tropical Africa", "n", { step: 3 }),
    box([1.2, 1.0], 1.8, "Blood", { step: 4, tone: "muted" }),
    arrow([2.15, 1.0], [2.65, 1.0], { step: 4 }),
    box([3.6, 1.0], 1.8, "Brain", { step: 4 }),
    arrow([4.55, 1.0], [5.1, 1.0], { step: 4 }),
    box([6.6, 1.0], 2.9, "Very sleepy", { step: 4, tone: "bad" }),
  ],
);

export const mosquitoVectors = fig(
  "Only female mosquitoes bite. A table: Anopheles carries Plasmodium, malaria; Culex carries Wuchereria, filariasis; Aedes carries the dengue, chikungunya and Zika viruses. Blackwater fever is a complication of severe P. falciparum malaria",
  4.2,
  [
    text([5, 3.7], "Only females suck blood", "n", { step: 1 }),
    ...table(
      [2.4, 2.6, 4.6],
      [
        head("Mosquito", "Carries", "Disease"),
        { cells: ["Anopheles", "Plasmodium", "Malaria"], step: 2 },
        { cells: ["Culex", "Wuchereria", "Filariasis"], step: 3 },
        { cells: ["Aedes", { label: "Dengue, chikungunya, Zika viruses", span: 2 }], step: 4 },
      ],
      3.6,
    ),
    box([5, 0.45], 9.6, "Blackwater fever: severe P. falciparum", { step: 5, tone: "bad" }),
  ],
);

export const houseflyFigure = fig(
  "A housefly does not bite. It carries germs from faeces on its legs and body to food, spreading typhoid, cholera and dysentery. Covering food and keeping clean stops it",
  4.0,
  [
    box([5, 3.6], 4.9, "No bite, no injection", { step: 1, tone: "muted" }),
    box([1.1, 2.5], 1.9, "Faeces", { step: 2, tone: "bad" }),
    arrow([2.1, 2.5], [2.55, 2.5], { step: 2 }),
    box([4.8, 2.5], 4.4, "Housefly legs, body", { step: 2 }),
    arrow([7.05, 2.5], [7.65, 2.5], { step: 2 }),
    box([8.65, 2.5], 1.9, "Food", { step: 2 }),
    arrow([8.65, 2.2], [8.65, 1.75], { step: 3 }),
    box([6.8, 1.4], 6.0, "Typhoid, cholera, dysentery", { step: 3, tone: "bad" }),
    box([3.0, 0.4], 5.0, "Cover food, keep clean", { step: 4, tone: "good" }),
  ],
);

export const protozoanOrNot = fig(
  "Diseases sorted by germ. Protozoan: malaria, amoebiasis, kala-azar, sleeping sickness. Bacterial: typhoid, cholera, TB. Viral: dengue, chikungunya. Worm: filariasis. Below: Aedes carries a virus and Culex a worm",
  4.9,
  [
    box([1.45, 4.05], 2.7, "Protozoan", { step: 1, tone: "good", h: 1.3 }),
    box([6.4, 4.4], 6.9, "Malaria, amoebiasis", { step: 1 }),
    box([6.4, 3.7], 6.9, "Kala-azar, sleeping sickness", { step: 1 }),
    box([1.45, 2.8], 2.7, "Bacterial", { step: 2, tone: "muted" }),
    box([6.4, 2.8], 6.9, "Typhoid, cholera, TB", { step: 2 }),
    box([1.45, 2.1], 2.7, "Viral", { step: 2, tone: "muted" }),
    box([6.4, 2.1], 6.9, "Dengue, chikungunya", { step: 2 }),
    box([1.45, 1.4], 2.7, "Worm", { step: 3, tone: "muted" }),
    box([6.4, 1.4], 6.9, "Filariasis", { step: 3 }),
    box([5, 0.35], 7.0, "Aedes: virus · Culex: worm", { step: 4, tone: "muted" }),
  ],
);

export const vectorMatchWorked = fig(
  "A table matching vectors: A, female Anopheles, Plasmodium, 4 malaria; B, Culex, Wuchereria, 3 filariasis; C, sandfly, Leishmania, 1 kala-azar; D, tsetse fly, Trypanosoma, 2 sleeping sickness",
  3.6,
  table(
    [2.8, 2.6, 4.3],
    [
      head("Vector", "Pathogen", "Disease"),
      { cells: ["A Anopheles", "Plasmodium", "4 Malaria"], step: 1 },
      { cells: ["B Culex", "Wuchereria", "3 Filariasis"], step: 2 },
      { cells: ["C Sandfly", "Leishmania", "1 Kala-azar"], step: 3 },
      { cells: ["D Tsetse fly", "Trypanosoma", "2 Sleeping sickness"], step: 4 },
    ],
    3.55,
    0.6,
    0.08,
  ),
);
