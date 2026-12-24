import type { Figure, FigureElement, Pt } from "../../types.ts";

/**
 * Own drawings for Skeleton and Movements (Balbharati Std XI Biology, chapter 16): schematics, flowcharts and
 * comparison tables, with the book's terms. Steps match the points of the slide each figure sits on.
 */

type Tone = FigureElement["tone"];
type At = FigureElement["labelAt"];
const st = (step?: number) => (step ? { step } : {});
const box = (at: Pt, w: number, label: string, tone?: Tone, step?: number, h = 0.6): FigureElement => ({ kind: "box", at, w, h, label, ...(tone && { tone }), ...st(step) });
const arrow = (from: Pt, to: Pt, tone?: Tone, step?: number): FigureElement => ({ kind: "vector", from, to, ...(tone && { tone }), ...st(step) });
const line = (from: Pt, to: Pt, tone: Tone = "muted", step?: number, dashed?: boolean): FigureElement => ({ kind: "segment", from, to, tone, ...st(step), ...(dashed && { dashed }) });
const text = (at: Pt, label: string, labelAt: At = "n", tone: Tone = "muted", step?: number): FigureElement => ({ kind: "label", at, label, labelAt, tone, ...st(step) });
const poly = (points: Pt[], tone?: Tone, step?: number): FigureElement => ({ kind: "area", points, ...(tone && { tone }), ...st(step) });
const rect = (x0: number, y0: number, x1: number, y1: number, tone?: Tone, step?: number): FigureElement => poly([[x0, y0], [x1, y0], [x1, y1], [x0, y1]], tone, step);
/** A bracket over (or under) a span, with end ticks pointing at the span. */
const bracket = (x0: number, x1: number, y: number, tone: Tone = "muted", step?: number, down = true): FigureElement[] => {
  const t = down ? -0.15 : 0.15;
  return [line([x0, y], [x1, y], tone, step), line([x0, y], [x0, y + t], tone, step), line([x1, y], [x1, y + t], tone, step)];
};

// ---- C01 Structure of skeletal muscle ----------------------------------------------------------------------

type SarcomereSteps = { z?: number; a?: number; h?: number | null; i?: number; thick?: number; thin?: number };

/** One sarcomere between two Z lines, its bands named as the book's text (p. 122) names them; actin stubs past each Z
 *  line belong to the next sarcomeres, so adjacent I bands meet at a Z line. `h: null` leaves out the H zone and M line. */
const sarcomere = (alt: string, s: SarcomereSteps): Figure => ({
  alt,
  axes: "none",
  view: { x: [0, 10], y: [-0.4, 6.1] },
  elements: [
    ...[1.25, 1.95, 2.65, 3.35].flatMap((y): FigureElement[] => [
      line([1, y], [4, y], "good"), line([6, y], [9, y], "good"), line([0.35, y], [1, y], "good"), line([9, y], [9.65, y], "good"),
    ]),
    ...[1.6, 2.3, 3.0].map((y) => rect(3, y - 0.1, 7, y + 0.1, "accent")),
    line([1, 1.0], [1, 3.6], "accent", s.z),
    line([9, 1.0], [9, 3.6], "accent", s.z),
    ...bracket(1, 9, 5.45, "muted", s.z),
    text([5, 5.5], "sarcomere", "n", "muted", s.z),
    text([1, 0.95], "Z line", "s", "accent", s.z),
    text([9, 0.95], "Z line", "s", "accent", s.z),
    ...(s.h === null ? [] : [
      line([5, 1.0], [5, 3.6], "muted", s.h, true),
      text([5, 3.65], "M line", "n", "muted", s.h),
      ...bracket(4, 6, 0.85, "muted", s.h, false),
      text([5, 0.8], "H zone", "s", "muted", s.h),
    ]),
    ...bracket(3, 7, 4.65, "accent", s.a),
    text([5, 4.7], "A band (dark)", "n", "accent", s.a),
    ...bracket(1, 3, 4.0, "good", s.i),
    text([2, 4.05], "I band", "n", "good", s.i),
    ...bracket(7, 9, 4.0, "good", s.i),
    text([8, 4.05], "I band", "n", "good", s.i),
    text([2.3, -0.3], "thin = actin", "n", "good", s.thin),
    text([7.5, -0.3], "thick = myosin", "n", "accent", s.thick),
  ],
});

/** Formal "The sarcomere". */
export const sarcomereBands: Figure = sarcomere(
  "One sarcomere between two Z lines, with the ends of the next sarcomeres' thin filaments beyond them: thick myosin filaments in the middle, thin actin filaments running in from each Z line and overlapping them. The dark A band spans the myosin; its centre, where there is no actin, is the H zone with the M line; the light I bands between each Z line and the A band hold actin only",
  { z: 1, a: 2, h: 2, i: 3, thick: 2, thin: 3 },
);

/** Worked: which band holds thin filaments only. */
export const sarcomereWorked: Figure = sarcomere(
  "One sarcomere between two Z lines: thin lines are actin, thick bars myosin. The A band spans the myosin, overlapped by actin; the I bands at the sides hold actin only",
  { thin: 1, thick: 1, a: 2, i: 2, h: null },
);

// ---- C02 Muscle contraction --------------------------------------------------------------------------------

const L = 2.5, R = 7.5, CW = 4.8, FW = 4.5;

/** Formal "Contraction": the book's Chart 16.5, down the left column and up the right. */
export const contractionFlow: Figure = {
  alt: "A flowchart of contraction: an impulse reaches the motor end plate and spreads along the T tubules; the sarcoplasmic reticulum releases calcium ions, which bind troponin, and tropomyosin moves off the active sites; the myosin head splits ATP, actomyosin forms, the heads tilt and pull, actin slides inward and the muscle contracts",
  axes: "none",
  view: { x: [0, 10], y: [0.1, 5.1] },
  elements: [
    box([L, 4.6], FW, "Impulse at end plate", "accent", 1),
    arrow([L, 4.3], [L, 3.9], "muted", 1),
    box([L, 3.6], FW, "Along T tubules", "accent", 1),
    arrow([L, 3.3], [L, 2.9], "muted", 2),
    box([L, 2.6], FW, "SR releases Ca²⁺", "good", 2),
    arrow([L, 2.3], [L, 1.9], "muted", 2),
    box([L, 1.6], FW, "Ca²⁺ binds troponin", "good", 2),
    arrow([L, 1.3], [L, 0.9], "muted", 2),
    box([L, 0.6], FW, "Tropomyosin moves off", "good", 2),
    arrow([L + FW / 2, 0.6], [R - FW / 2, 0.6], "muted", 3),
    box([R, 0.6], FW, "Myosin splits ATP", "accent", 3),
    arrow([R, 0.9], [R, 1.3], "muted", 3),
    box([R, 1.6], FW, "Actomyosin forms", "accent", 3),
    arrow([R, 1.9], [R, 2.3], "muted", 3),
    box([R, 2.6], FW, "Heads tilt and pull", "accent", 3),
    arrow([R, 2.9], [R, 3.3], "muted", 3),
    box([R, 3.6], FW, "Actin slides inward", "accent", 3),
    arrow([R, 3.9], [R, 4.3], "muted", 3),
    box([R, 4.6], FW, "Muscle contracts", "good", 3),
  ],
};

/** Formal "Relaxation": the same events in reverse. */
export const relaxationFlow: Figure = {
  alt: "A flowchart of relaxation: stimulation stops; calcium ions are returned, using energy; the troponin-tropomyosin complex covers the active sites again; actin slides back and the muscle relaxes",
  axes: "none",
  view: { x: [0, 10], y: [0.1, 4.3] },
  elements: [
    box([5, 3.8], 7.6, "Stimulation stops", "muted", 1),
    arrow([5, 3.5], [5, 3.1], "muted", 1),
    box([5, 2.8], 7.6, "Ca²⁺ returned: uses energy", "accent", 1),
    arrow([5, 2.5], [5, 2.1], "muted", 2),
    box([5, 1.8], 7.6, "Troponin-tropomyosin covers sites", "accent", 2),
    arrow([5, 1.5], [5, 1.1], "muted", 3),
    box([5, 0.8], 7.6, "Actin slides back: muscle relaxes", "good", 3),
  ],
};

/** Worked: what happens when calcium cannot leave the sarcoplasmic reticulum. */
export const calciumBlocked: Figure = {
  alt: "A chain: a drug keeps calcium ions in the sarcoplasmic reticulum; troponin is not changed; tropomyosin keeps covering the active sites; myosin cannot bind, so there is no contraction",
  axes: "none",
  view: { x: [0, 10], y: [0.1, 4.3] },
  elements: [
    box([5, 3.8], 7.6, "Drug: no Ca²⁺ leaves the SR", "bad"),
    arrow([5, 3.5], [5, 3.1], "muted", 1),
    box([5, 2.8], 7.6, "Troponin not changed", "muted", 1),
    arrow([5, 2.5], [5, 2.1], "muted", 2),
    box([5, 1.8], 7.6, "Tropomyosin covers active sites", "muted", 2),
    arrow([5, 1.5], [5, 1.1], "muted", 2),
    box([5, 0.8], 7.6, "Myosin cannot bind: no contraction", "bad", 2),
  ],
};

// ---- C03 Properties of muscle ------------------------------------------------------------------------------

const TICKS = Array.from({ length: 17 }, (_, i) => Math.round((1.5 + i * 0.4) * 100) / 100);

/** Idea slide: rapid stimuli under one flat, sustained contraction (tetanus), then fatigue and the two fibre types. */
export const tetanusChart: Figure = {
  alt: "A tension against time sketch: a row of closely spaced stimulus marks under one curve that rises and stays flat, a sustained contraction called tetanus. Below: anaerobic work makes lactic acid and fatigue; red fibres resist fatigue, white fibres tire sooner",
  axes: "none",
  view: { x: [0, 10], y: [0, 6.5] },
  elements: [
    line([0.6, 3.0], [9.6, 3.0], "muted", 1),
    line([0.6, 3.0], [0.6, 6.0], "muted", 1),
    text([0.6, 6.0], "tension", "n", "muted", 1),
    text([9.4, 3.0], "time", "s", "muted", 1),
    ...TICKS.map((x) => line([x, 2.75], [x, 3.0], "accent", 1)),
    text([4.7, 2.7], "rapid stimuli", "s", "accent", 1),
    { kind: "curve", points: [[1.5, 3.0], [1.9, 4.3], [2.3, 5.0], [2.7, 5.3], [3.5, 5.4], [5.0, 5.4], [6.5, 5.4], [8.1, 5.4], [8.5, 4.6], [8.9, 3.6], [9.2, 3.0]], tone: "accent", step: 1 },
    text([5.0, 5.5], "tetanus: sustained contraction", "n", "accent", 1),
    box([5, 1.5], 9.2, "Anaerobic work → lactic acid → fatigue", "bad", 2),
    box([L, 0.5], CW, "Red: resists fatigue", "good", 3),
    box([R, 0.5], CW, "White: tires sooner", "muted", 3),
  ],
};

/** Formal "Tetanus and fatigue": the two chains side by side. */
export const tetanusFatigue: Figure = {
  alt: "Two chains. Tetanus: rapid stimuli, no time to relax, the muscle stays contracted. Muscle fatigue: strenuous exercise, oxygen falls short, pyruvic acid is reduced to lactic acid, which brings tiredness, pain and cramps",
  axes: "none",
  view: { x: [0, 10], y: [0.1, 4.7] },
  elements: [
    text([L, 4.05], "Tetanus", "n", "accent", 1),
    box([L, 3.6], CW, "Rapid stimuli", "accent", 1),
    arrow([L, 3.3], [L, 2.9], "muted", 1),
    box([L, 2.6], CW, "No time to relax", "accent", 1),
    arrow([L, 2.3], [L, 1.9], "muted", 1),
    box([L, 1.6], CW, "Stays contracted", "accent", 1),
    text([R, 4.05], "Muscle fatigue", "n", "bad", 2),
    box([R, 3.6], CW, "Strenuous exercise", "muted", 2),
    arrow([R, 3.3], [R, 2.9], "muted", 2),
    box([R, 2.6], CW, "Oxygen falls short", "muted", 2),
    arrow([R, 2.3], [R, 1.9], "muted", 2),
    box([R, 1.6], CW, "Pyruvic → lactic acid", "bad", 2),
    arrow([R, 1.3], [R, 0.9], "muted", 3),
    box([R, 0.6], CW, "Fatigue: pain, cramps", "bad", 3),
  ],
};

/** A table of red and white fibres; `m`, `r`, `w`, `l` are the steps of the myoglobin row, red respiration, white
 *  respiration and the lactic acid row. */
const fibres = (alt: string, m?: number, r?: number, w?: number, l?: number): Figure => ({
  alt,
  axes: "none",
  view: { x: [0, 10], y: [0.2, 4.2] },
  elements: [
    box([4.6, 3.6], 3.0, "Red fibres", "bad"),
    box([8.1, 3.6], 3.6, "White fibres", "muted"),
    box([1.5, 2.7], 2.8, "Myoglobin", "muted", m),
    box([4.6, 2.7], 3.0, "much", "bad", m),
    box([8.1, 2.7], 3.6, "little", "muted", m),
    box([1.5, 1.8], 2.8, "Respiration", "muted", r),
    box([4.6, 1.8], 3.0, "aerobic", "bad", r),
    box([8.1, 1.8], 3.6, "turns anaerobic", "muted", w),
    box([1.5, 0.9], 2.8, "Lactic acid", "muted", l),
    box([4.6, 0.9], 3.0, "little", "bad", l),
    box([8.1, 0.9], 3.6, "builds up", "muted", l),
  ],
});

const FIBRES_ALT = "A table comparing red and white fibres: myoglobin, much in red, little in white; respiration, aerobic in red, turning anaerobic in white; lactic acid, little in red, building up in white";

/** Formal "Red and white fibres": a comparison table. */
export const redWhiteFibres: Figure = fibres(FIBRES_ALT, 1, 2, 3, 3);

/** Worked: the same table, row by row with the steps (white fibres: little myoglobin, then anaerobic, lactic acid). */
export const fibresWorked: Figure = fibres(FIBRES_ALT, 1, 2, 2, 2);

// ---- C04 Axial and appendicular skeleton -------------------------------------------------------------------

/** Idea slide: where the atlas and axis sit, what they do, and the bones of the wrist and ankle with their counts. */
export const boneCounts: Figure = {
  alt: "Two columns. Neck, seven cervical vertebrae: C1 is the atlas, C2 the axis; they carry and move the head and guard the spinal cord. Hand and foot: 8 carpals in the wrist, 5 metacarpals in the palm, 7 tarsals in the ankle, 5 metatarsals in the sole",
  axes: "none",
  view: { x: [0, 10], y: [0.1, 4.8] },
  elements: [
    text([L, 4.05], "Neck: 7 cervical", "n", "accent", 1),
    box([L, 3.6], CW, "C1: atlas", "accent", 1),
    box([L, 2.6], CW, "C2: axis", "accent", 1),
    box([L, 1.6], CW, "Carry, move the head", "good", 2),
    box([L, 0.6], CW, "Guard the spinal cord", "good", 2),
    text([R, 4.05], "Hand and foot", "n", "muted", 3),
    box([R, 3.6], CW, "Wrist: 8 carpals", "muted", 3),
    box([R, 2.6], CW, "Palm: 5 metacarpals", "muted", 3),
    box([R, 1.6], CW, "Ankle: 7 tarsals", "muted", 3),
    box([R, 0.6], CW, "Sole: 5 metatarsals", "muted", 3),
  ],
};

// ---- C05 Joints --------------------------------------------------------------------------------------------

/** Idea slide: the three kinds of joint by movement, with an example of each. */
export const jointTypes: Figure = {
  alt: "A table of joints: fibrous joints (sutures) are immovable, as in the skull bones; cartilaginous joints are slightly movable, as in the vertebral discs; synovial joints are freely movable, as at the elbow and knee",
  axes: "none",
  view: { x: [0, 10], y: [0.2, 4.2] },
  elements: [
    text([1.65, 3.55], "Joint", "n", "muted"),
    text([4.4, 3.55], "Movement", "n", "muted"),
    text([7.75, 3.55], "Example", "n", "muted"),
    box([1.65, 3.0], 3.1, "Fibrous", "muted", 1),
    box([4.4, 3.0], 2.2, "none", "muted", 1),
    box([7.75, 3.0], 4.3, "skull bones", "muted", 1),
    box([1.65, 2.0], 3.1, "Cartilaginous", "accent", 2),
    box([4.4, 2.0], 2.2, "slight", "accent", 2),
    box([7.75, 2.0], 4.3, "vertebral discs", "accent", 2),
    box([1.65, 1.0], 3.1, "Synovial", "good", 3),
    box([4.4, 1.0], 2.2, "free", "good", 3),
    box([7.75, 1.0], 4.3, "elbow, knee", "good", 3),
  ],
};

const SY0 = 3.55, SY1 = 4.15;
/** Two bone ends meeting at a suture centred at x = c; `left` and `right` are the joint edge from bottom to top. */
const suture = (c: number, left: Pt[], right: Pt[]): FigureElement[] => [
  poly([[c - 1, SY0], ...left.map(([x, y]): Pt => [c + x, y]), [c - 1, SY1]], "muted", 1),
  poly([[c + 1, SY0], ...right.map(([x, y]): Pt => [c + x, y]), [c + 1, SY1]], "muted", 1),
];

/** Formal "Sutures and cartilage": the book's Table 16.34 sutures as its edge sketches, then the two cartilaginous joints. */
export const suturesCartilage: Figure = {
  alt: "Top: four sutures as two bone plates meeting, as in the book's table: butt, square edges; scarf, slanting (tapering) edges; lap, one plate overlapping the other; serrate, interlocking zig-zag edges. Bottom left: synchondrosis, two bones joined by hyaline cartilage, as at the epiphyseal plate. Bottom right: symphysis, two bones joined by a disc of fibrocartilage, as in the intervertebral discs",
  axes: "none",
  view: { x: [0, 10], y: [0, 4.9] },
  elements: [
    text([5, 4.45], "Sutures", "n", "muted", 1),
    ...suture(1.25, [[-0.04, SY0], [-0.04, SY1]], [[0.04, SY0], [0.04, SY1]]),
    text([1.25, 3.45], "butt", "s", "muted", 1),
    ...suture(3.75, [[-0.34, SY0], [0.26, SY1]], [[-0.26, SY0], [0.34, SY1]]),
    text([3.75, 3.45], "scarf", "s", "muted", 1),
    rect(5.25, 3.92, 6.6, 4.25, "muted", 1),
    rect(5.9, 3.55, 7.25, 3.88, "muted", 1),
    text([6.25, 3.45], "lap", "s", "muted", 1),
    ...suture(8.75, [[-0.2, SY0], [0.2, 3.7], [-0.2, 3.85], [0.2, 4.0], [-0.2, SY1]], [[-0.12, SY0], [0.28, 3.7], [-0.12, 3.85], [0.28, 4.0], [-0.12, SY1]]),
    text([8.75, 3.45], "serrate", "s", "muted", 1),
    rect(0.5, 1.1, 2.05, 1.8, "muted", 2),
    rect(2.15, 1.1, 2.65, 1.8, "good", 2),
    rect(2.75, 1.1, 4.3, 1.8, "muted", 2),
    text([2.4, 1.9], "hyaline cartilage", "n", "good", 2),
    text([2.4, 1.0], "Synchondrosis", "s", "good", 2),
    text([2.4, 0.55], "epiphyseal plate", "s", "muted", 2),
    rect(5.7, 1.1, 7.15, 1.8, "muted", 3),
    { kind: "ellipse", centre: [7.4, 1.45], rx: 0.18, ry: 0.42, tone: "accent", step: 3 },
    rect(7.65, 1.1, 9.1, 1.8, "muted", 3),
    text([7.4, 1.9], "fibrocartilage disc", "n", "accent", 3),
    text([7.4, 1.0], "Symphysis", "s", "accent", 3),
    text([7.4, 0.55], "intervertebral discs", "s", "muted", 3),
  ],
};

// ---- C06 Disorders of muscles and bones --------------------------------------------------------------------

const HOLES_NORMAL: Pt[] = [[1.3, 3.7], [2.1, 3.9], [3.0, 3.6], [3.7, 3.85], [1.6, 2.9], [2.5, 3.1], [3.4, 2.8], [1.2, 2.2], [2.2, 2.3], [3.1, 2.1], [3.8, 2.4], [2.7, 1.8]];
const HOLES_POROUS: Pt[] = [[6.5, 3.6], [7.7, 3.7], [8.6, 3.35], [7.0, 2.75], [8.25, 2.45], [6.4, 2.1], [7.6, 2.05]];

/** Idea slide: dense and porous bone side by side, then gout and sprain. */
export const boneDensity: Figure = {
  alt: "Two blocks of bone: normal bone, dense with small spaces; bone with osteoporosis, porous with large spaces. Below: gout, urate in the joints; sprain, a torn ligament",
  axes: "none",
  view: { x: [0, 10], y: [0, 4.6] },
  elements: [
    rect(0.8, 1.6, 4.2, 4.2, "accent", 1),
    ...HOLES_NORMAL.map((c): FigureElement => ({ kind: "circle", centre: c, r: 0.13, tone: "muted", step: 1 })),
    text([2.5, 1.5], "normal bone", "s", "accent", 1),
    rect(5.8, 1.6, 9.2, 4.2, "bad", 1),
    ...HOLES_POROUS.map((c): FigureElement => ({ kind: "circle", centre: c, r: 0.38, tone: "muted", step: 1 })),
    text([7.5, 1.5], "osteoporosis: porous", "s", "bad", 1),
    box([L, 0.45], CW, "Gout: urate in joints", "bad", 2),
    box([R, 0.45], CW, "Sprain: ligament tear", "bad", 3),
  ],
};

const OY = [4.2, 3.4, 2.6, 1.8, 1.0];

/** Formal "Osteoporosis": the causes feed bone loss, which leaves porous, brittle bones. */
export const osteoporosisCauses: Figure = {
  alt: "Causes on the left: ageing, less estrogen, low calcium, vitamin D deficiency and excess parathormone. They lead to resorption outpacing formation, which leaves porous, brittle bones",
  axes: "none",
  view: { x: [0, 10], y: [0.5, 4.7] },
  elements: [
    box([2.25, OY[0]], 4.3, "Ageing", "muted", 2),
    box([2.25, OY[1]], 4.3, "Less estrogen", "muted", 2),
    box([2.25, OY[2]], 4.3, "Low calcium", "muted", 2),
    box([2.25, OY[3]], 4.3, "Vitamin D deficiency", "muted", 2),
    box([2.25, OY[4]], 4.3, "Excess parathormone", "muted", 3),
    ...OY.slice(0, 4).map((y) => line([4.4, y], [4.65, y], "muted", 2)),
    line([4.4, OY[4]], [4.65, OY[4]], "muted", 3),
    line([4.65, OY[3]], [4.65, OY[0]], "muted", 2),
    line([4.65, OY[4]], [4.65, OY[3]], "muted", 3),
    box([7.55, 3.3], 4.5, "Resorption > formation", "accent", 1),
    arrow([4.65, 3.3], [5.3, 3.3], "muted", 2),
    arrow([7.55, 3.0], [7.55, 2.2], "muted", 1),
    box([7.55, 1.9], 4.5, "Porous, brittle bones", "bad", 1),
  ],
};

/** Formal "Gout, sprain and fracture": each problem and what lies behind it. */
export const jointProblems: Figure = {
  alt: "A table: gout, sodium urate deposits in the joints; sprain, the ligaments stretched or torn; fracture, a splint keeps the broken ends in line",
  axes: "none",
  view: { x: [0, 10], y: [0.2, 3.3] },
  elements: [
    box([1.6, 2.7], 2.8, "Gout", "bad", 1),
    box([6.45, 2.7], 6.5, "sodium urate in joints: pain", "bad", 1),
    box([1.6, 1.7], 2.8, "Sprain", "bad", 2),
    box([6.45, 1.7], 6.5, "ligaments stretched or torn", "bad", 2),
    box([1.6, 0.7], 2.8, "Fracture", "muted", 3),
    box([6.45, 0.7], 6.5, "splint keeps ends in line", "good", 3),
  ],
};

/** Worked: a broken bone; muscles would shift its ends; a plank tied along it keeps it still. */
export const splint: Figure = {
  alt: "A long bone broken across the middle. Muscles pulling on it would slide the broken ends past each other. A wooden plank tied along the leg, the splint, keeps the ends in line",
  axes: "none",
  view: { x: [0, 10], y: [0.4, 4.3] },
  elements: [
    poly([[0.8, 2.0], [4.8, 2.0], [5.0, 2.2], [4.85, 2.4], [5.05, 2.6], [0.8, 2.6]], "muted"),
    poly([[9.2, 2.0], [4.95, 2.0], [5.15, 2.2], [5.0, 2.4], [5.2, 2.6], [9.2, 2.6]], "muted"),
    text([5.0, 2.65], "fracture", "n", "bad"),
    arrow([1.8, 3.4], [3.6, 3.4], "bad", 1),
    arrow([8.2, 3.4], [6.4, 3.4], "bad", 1),
    text([5.0, 3.55], "muscles pull: ends shift", "n", "bad", 1),
    rect(0.6, 1.25, 9.4, 1.65, "good", 2),
    ...[2.0, 3.8, 6.2, 8.0].map((x) => line([x, 1.25], [x, 2.7], "good", 2)),
    text([5.0, 1.05], "splint (plank) keeps it still", "s", "good", 2),
  ],
};
