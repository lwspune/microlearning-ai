import type { Figure, FigureElement, Pt } from "../../types.ts";

/**
 * Figures for the Indian Constitution, all drawn here: flowcharts, tables of boxes and timelines of dated events.
 * Every fact is from the lesson's own text. Steps match the points of the slide each figure sits on.
 */

type Tone = FigureElement["tone"];
const H = 0.7;
const r = (v: number) => Math.round(v * 1000) / 1000;
const opt = (step?: number, tone?: Tone) => ({ ...(step && { step }), ...(tone && { tone }) });
const box = (at: Pt, w: number, label: string, step?: number, tone?: Tone, h = H): FigureElement => ({ kind: "box", at, w, h, label, ...opt(step, tone) });
/** A bare bar (no label). */
const bar = (at: Pt, w: number, step?: number, tone?: Tone, h = H): FigureElement => ({ kind: "box", at, w, h, ...opt(step, tone) });
/** A line of text centred on `at`. */
const text = (at: Pt, label: string, step?: number, tone: Tone = "muted"): FigureElement => ({ kind: "label", at: [at[0], r(at[1] + 0.35)], label, labelAt: "s", ...opt(step, tone) });
/** Text to the right ("e") or left ("w") of `at`, vertically centred on it. */
const side = (at: Pt, label: string, labelAt: "e" | "w", step?: number, tone: Tone = "muted"): FigureElement => ({ kind: "label", at, label, labelAt, ...opt(step, tone) });
const arrow = (from: Pt, to: Pt, step?: number, tone: Tone = "muted"): FigureElement => ({ kind: "vector", from, to, ...opt(step, tone) });
const seg = (from: Pt, to: Pt, step?: number, dashed?: boolean): FigureElement => ({ kind: "segment", from, to, tone: "muted", ...(dashed && { dashed }), ...opt(step) });
const dot = (at: Pt, label: string, step?: number, tone?: Tone): FigureElement => ({ kind: "point", at, label, labelAt: "n", ...opt(step, tone) });
const fig = (alt: string, y: [number, number], elements: FigureElement[]): Figure => ({ alt, axes: "none", view: { x: [0, 10], y }, elements });

// ---- Tables ------------------------------------------------------------------------------------------------

type Cell = { text: string; step?: number; tone?: Tone };
type Group = { head?: string; headStep?: number; headTone?: Tone; cells: Cell[] };

/**
 * A table of boxes: each group's head on the left (one box spanning its rows), its cells on the right.
 * A group without a head spans the full width. An optional title row and header row sit on top.
 */
function grouped(alt: string, groups: Group[], o: { headW: number; header?: [string, string]; title?: string; titleStep?: number }): Figure {
  const ROW = 0.85, GAP = 0.12, BH = 0.68;
  const cellX0 = 0.05 + o.headW + 0.15;
  const cellW = r(9.95 - cellX0);
  const cellX = r(cellX0 + cellW / 2);
  const headX = r(0.05 + o.headW / 2);
  const rows = (o.title ? 1 : 0) + (o.header ? 1 : 0) + groups.reduce((n, g) => n + g.cells.length, 0);
  const height = r(rows * ROW + (groups.length - 1) * GAP + 0.1);
  const els: FigureElement[] = [];
  let y = height - 0.05 - ROW / 2;
  if (o.title) {
    els.push(box([5, r(y)], 9.9, o.title, o.titleStep, "muted", BH));
    y -= ROW;
  }
  if (o.header) {
    els.push(box([headX, r(y)], o.headW, o.header[0], undefined, "muted", BH), box([cellX, r(y)], cellW, o.header[1], undefined, "muted", BH));
    y -= ROW;
  }
  groups.forEach((g, gi) => {
    if (gi > 0) y -= GAP;
    const first = y;
    for (const c of g.cells) {
      els.push(g.head ? box([cellX, r(y)], cellW, c.text, c.step, c.tone, BH) : box([5, r(y)], 9.9, c.text, c.step, c.tone, BH));
      y -= ROW;
    }
    const last = y + ROW;
    if (g.head) els.push(box([headX, r((first + last) / 2)], o.headW, g.head, g.headStep ?? g.cells[0].step, g.headTone, r(first - last + BH)));
  });
  return fig(alt, [0, height], els);
}

// ---- Timelines of dated events -----------------------------------------------------------------------------

type Row = { date?: string; text: string; step?: number; tone?: Tone; date2?: string; text2?: string; step2?: number };

/**
 * Dated events, one row each from the top: the date in a box on the left, the event beside it, a line joining the
 * dates. A row without a date continues the event above it. A row with date2 holds two short events side by side.
 */
function milestones(alt: string, rows: Row[], o: { dateW?: number; title?: string } = {}): Figure {
  const ROW = 0.92;
  const dateW = o.dateW ?? 1.4;
  const n = rows.length + (o.title ? 1 : 0);
  const height = r(n * ROW + 0.1);
  const yAt = (i: number) => r(height - 0.05 - ROW * (i + 0.5));
  const dx = r(0.1 + dateW / 2);
  const ex0 = 0.1 + dateW + 0.2;
  const ew = r(9.9 - ex0);
  const els: FigureElement[] = [];
  if (o.title) els.push(box([5, yAt(0)], 9.8, o.title, undefined, "muted"));
  let prev: number | undefined;
  let prevStep = 0;
  rows.forEach((row, k) => {
    const y = yAt(k + (o.title ? 1 : 0));
    if (row.date) {
      // The joining line shows once both dates it joins are on screen.
      const lineStep = Math.max(prevStep, row.step ?? 0) || undefined;
      if (prev !== undefined) els.push(seg([dx, r(prev - H / 2)], [dx, r(y + H / 2)], lineStep));
      els.push(box([dx, y], dateW, row.date, row.step, "muted"));
      prev = y;
      prevStep = row.step ?? 0;
    }
    if (row.date2 && row.text2) {
      const half = (ew - 0.2 - dateW - 0.2) / 2; // two events share the row
      const w1 = r(half);
      els.push(box([r(ex0 + w1 / 2), y], w1, row.text, row.step, row.tone));
      const d2 = ex0 + w1 + 0.2;
      els.push(box([r(d2 + dateW / 2), y], dateW, row.date2, row.step2 ?? row.step, "muted"));
      const e2 = d2 + dateW + 0.2;
      els.push(box([r((e2 + 9.9) / 2), y], r(9.9 - e2), row.text2, row.step2 ?? row.step, row.tone));
    } else {
      els.push(box([r(ex0 + ew / 2), y], ew, row.text, row.step, row.tone));
    }
  });
  return fig(alt, [0, height], els);
}

// ==== C01 Making of the Constitution ========================================================================

export const assemblyIdea = fig(
  "The Constitution of India at the top, framed by the Constituent Assembly and built on the Government of India Act, 1935; below, a line of dates: 9 December 1946, the first sitting; 26 November 1949, adopted; 26 January 1950, in force",
  [0.75, 6.15],
  [
    box([5, 5.7], 6.0, "The Constitution of India"),
    box([2.35, 4.1], 4.5, "Constituent Assembly", 2),
    arrow([2.9, 4.45], [3.8, 5.35], 2),
    box([7.45, 4.1], 4.9, "Govt of India Act 1935", 4, "muted"),
    arrow([6.9, 4.45], [6.2, 5.35], 4),
    seg([0.8, 1.9], [9.2, 1.9], 3),
    dot([1.2, 1.9], "9 Dec 1946", 3),
    text([1.2, 1.25], "first sitting", 3),
    dot([5, 1.9], "26 Nov 1949", 3),
    text([5, 1.25], "adopted", 3),
    dot([8.8, 1.9], "26 Jan 1950", 6, "good"),
    text([8.8, 1.25], "in force", 6),
  ],
);

export const companyActs = milestones(
  "East India Company rule and four Acts of Britain's Parliament: 1773, the Regulating Act set up a Supreme Court; 1784, Pitt's India Act set up a Board of Control; 1813, the Charter Act ended the trade monopoly; 1858, the Government of India Act brought Crown rule",
  [
    { date: "1773", text: "Regulating Act: Supreme Court", step: 2 },
    { date: "1784", text: "Pitt's India Act: Board of Control", step: 3 },
    { date: "1813", text: "Charter Act: trade monopoly ends", step: 4 },
    { date: "1858", text: "Govt of India Act: Crown rule", step: 5, tone: "good" },
  ],
  { title: "East India Company rule" },
);

export const assembly1946 = fig(
  "The Government of India Act, 1935 with provincial autonomy; the Cabinet Mission Plan forms the Constituent Assembly, 1946, and the provincial assemblies elect its members; it first met on 9 December 1946 with Sinha as temporary chairman, and after independence it was also the legislature",
  [0.45, 6.95],
  [
    box([5, 6.5], 5.3, "Govt of India Act, 1935", 1),
    text([5, 5.85], "provincial autonomy", 1),
    box([2.45, 4.7], 4.7, "Cabinet Mission Plan", 2),
    box([7.45, 4.7], 4.9, "Provincial assemblies", 3),
    box([5, 3.0], 6.2, "Constituent Assembly, 1946", 2),
    arrow([2.6, 4.35], [3.6, 3.35], 2),
    arrow([7.3, 4.35], [6.4, 3.35], 3),
    text([8.4, 3.85], "elect members", 3),
    arrow([3.6, 2.65], [2.9, 1.75], 4),
    box([2.45, 1.4], 4.7, "First met 9 Dec 1946", 4),
    text([2.45, 0.75], "Sinha, temporary chairman", 4),
    arrow([6.4, 2.65], [7.1, 1.75], 5),
    box([7.45, 1.4], 4.9, "Also the legislature", 5),
    text([7.6, 0.75], "after independence", 5),
  ],
);

export const whoDidWhat = grouped(
  "A table of who did what: Rajendra Prasad, permanent president; Jawaharlal Nehru, the Objectives Resolution, the basis of the Preamble; B. N. Rau, constitutional adviser; B. R. Ambedkar, chair of the Drafting Committee; S. N. Mukherjee, chief draftsman",
  [
    { head: "Rajendra Prasad", cells: [{ text: "permanent president", step: 1 }] },
    { head: "Jawaharlal Nehru", cells: [{ text: "Objectives Resolution", step: 2 }, { text: "basis of the Preamble", step: 3 }] },
    { head: "B. N. Rau", cells: [{ text: "constitutional adviser", step: 4 }] },
    { head: "B. R. Ambedkar", cells: [{ text: "Drafting Committee chair", step: 5, tone: "good" }] },
    { head: "S. N. Mukherjee", cells: [{ text: "chief draftsman", step: 6 }] },
  ],
  { headW: 3.9 },
);

export const flagDebateSigning = fig(
  "22 July 1947, the national flag adopted; a bar of 165 days of sittings in 11 sessions, 114 of them spent debating the Draft; 26 November 1949, the Constitution adopted; 24 January 1950, signed, with Rajendra Prasad elected the first President",
  [1.6, 6.35],
  [
    box([1.45, 5.9], 2.7, "22 Jul 1947", 1, "muted"),
    box([6.45, 5.9], 6.9, "National flag adopted", 1),
    text([5, 4.85], "165 days of sittings in 11 sessions", 2),
    bar([5, 4.15], 9.4, 2, "muted"),
    box([3.547, 4.15], 6.495, "114 days: Draft debated", 3),
    box([1.45, 3.0], 2.7, "26 Nov 1949", 4, "muted"),
    box([6.45, 3.0], 6.9, "Constitution adopted", 4, "good"),
    box([1.45, 2.05], 2.7, "24 Jan 1950", 5, "muted"),
    box([6.45, 2.05], 6.9, "Signed; Prasad first President", 5),
  ],
);

export const adoptedInForce = fig(
  "A line of dates: 26 January 1930, Purna Swaraj Day; 26 November 1949, adopted, when citizenship and election provisions took effect; 26 January 1950, in force, now Republic Day; an arc joins the two 26 Januarys; below, the Acts it replaced: the Government of India Act, 1935 and the Indian Independence Act, 1947",
  [0, 5.3],
  [
    seg([0.6, 3.0], [9.4, 3.0]),
    dot([4.6, 3.0], "26 Nov 1949", 1),
    text([4.6, 2.45], "adopted", 1),
    dot([8.4, 3.0], "26 Jan 1950", 1, "good"),
    text([8.4, 2.45], "in force", 1),
    text([4.6, 1.95], "citizenship, elections", 2),
    text([8.4, 1.95], "Republic Day", 3),
    dot([1.3, 3.0], "26 Jan 1930", 4),
    text([1.3, 2.45], "Purna Swaraj Day", 4),
    { kind: "curve", points: [[1.3, 3.75], [3.1, 4.45], [4.85, 4.7], [6.6, 4.45], [8.4, 3.75]], tone: "muted", step: 4 },
    text([4.85, 5.0], "same date, 26 January", 4),
    box([5, 1.25], 8, "Replaced: Govt of India Act, 1935", 5, "muted"),
    box([5, 0.4], 8, "and Indian Independence Act, 1947", 5, "muted"),
  ],
);

export const assemblyDuration = fig(
  "A line from the first sitting on 9 December 1946 to the adoption on 26 November 1949: a bar of 2 years 11 months up to 9 November 1949, then 17 more days, 18 counting both end days",
  [0.2, 4.4],
  [
    seg([0.6, 2.2], [9.4, 2.2]),
    { kind: "point", at: [1.0, 2.2], label: "9 Dec 1946", labelAt: "s", step: 1 },
    text([1.0, 2.65], "first sitting", 1),
    { kind: "point", at: [9.0, 2.2], label: "26 Nov 1949", labelAt: "s", step: 2, tone: "good" },
    text([9.0, 2.65], "adopted", 2),
    seg([7.6, 2.2], [7.6, 3.7], 3, true),
    text([7.6, 1.15], "9 Nov 1949", 3),
    box([4.3, 3.4], 6.6, "2 years 11 months", 3),
    bar([8.3, 3.4], 1.4, 4, "good"),
    text([8.3, 4.1], "17 days", 4),
    text([5, 0.5], "17 days, or 18 counting both end days", 4),
  ],
);

// ==== C02 Where the Constitution's ideas came from ==========================================================

export const borrowedIdea = grouped(
  "A table of sources and what India took: the 1935 Act, the largest single source; Britain, the parliamentary system; the USA, Fundamental Rights and judicial review; Ireland, the Directive Principles; the USSR, the Fundamental Duties",
  [
    { head: "1935 Act", cells: [{ text: "the largest single source", step: 3, tone: "good" }] },
    { head: "Britain", cells: [{ text: "parliamentary system", step: 4 }] },
    { head: "USA", cells: [{ text: "Fundamental Rights, judicial review", step: 4 }] },
    { head: "Ireland", cells: [{ text: "Directive Principles", step: 5 }] },
    { head: "USSR", cells: [{ text: "Fundamental Duties", step: 5 }] },
  ],
  { headW: 2.0, header: ["Source", "What India took"] },
);

export const parliamentarySystem = fig(
  "The parliamentary system: a nominal head of state; a Cabinet with real power, answerable to the legislature; the legislature has two Houses, the Lok Sabha, presided over by the Speaker, and the Rajya Sabha",
  [0, 6.1],
  [
    box([5, 5.6], 5.6, "Head of state: nominal", 1, "muted"),
    box([5, 4.0], 5.6, "Cabinet: real power", 1, "good"),
    arrow([5, 3.65], [5, 2.75], 1),
    side([5.1, 3.2], "answerable to", "e", 1),
    box([5, 2.4], 5.6, "Legislature", 1),
    arrow([4, 2.05], [3, 1.25], 5),
    arrow([6, 2.05], [7, 1.25], 5),
    box([2.6, 0.9], 3.6, "Lok Sabha", 5),
    box([7.4, 0.9], 3.6, "Rajya Sabha", 5),
    text([2.6, 0.25], "Speaker presides", 6),
  ],
);

export const usaFeatures = fig(
  "Features from the USA: Fundamental Rights in Part III; courts strike down a law by judicial review; the courts are independent; Parliament can remove the President by impeachment; the Vice-President chairs the Rajya Sabha",
  [0.3, 6.4],
  [
    box([5, 5.9], 7.0, "Fundamental Rights (Part III)", 1),
    box([2.3, 4.3], 4.2, "A law", 2, "muted"),
    box([7.9, 4.3], 2.6, "Courts", 2),
    arrow([6.6, 4.3], [4.4, 4.3], 2, "bad"),
    text([5.4, 4.95], "judicial review", 2),
    text([7.9, 3.65], "independent", 3),
    box([2.3, 2.4], 4.2, "Parliament", 4),
    box([7.9, 2.4], 3.0, "President", 4),
    arrow([4.4, 2.4], [6.4, 2.4], 4, "bad"),
    text([5.4, 2.95], "impeachment", 4),
    box([2.3, 0.8], 4.2, "Rajya Sabha", 5),
    box([7.9, 0.8], 3.4, "Vice-President", 5),
    arrow([6.2, 0.8], [4.4, 0.8], 5),
    text([5.3, 1.35], "chairs", 5),
  ],
);

export const irelandCanadaAustralia = grouped(
  "A table: Ireland gave the Directive Principles, the way the President is elected and nomination to the Rajya Sabha; Canada a federation with a strong Centre and residuary powers to the Centre; Australia the Concurrent List and the joint sitting of the two Houses",
  [
    { head: "Ireland", cells: [{ text: "Directive Principles", step: 1 }, { text: "how the President is elected", step: 2 }, { text: "nominating Rajya Sabha members", step: 2 }] },
    { head: "Canada", cells: [{ text: "federation with a strong Centre", step: 3 }, { text: "residuary powers to the Centre", step: 4 }] },
    { head: "Australia", cells: [{ text: "Concurrent List", step: 5 }, { text: "joint sitting of the two Houses", step: 6 }] },
  ],
  { headW: 2.25 },
);

export const ussrFranceOthers = grouped(
  "A table: the USSR gave the Fundamental Duties and was the model for the Five-Year Plans; France the republic and liberty, equality, fraternity; Weimar Germany the suspension of rights in an emergency; South Africa the amendment procedure and Rajya Sabha elections; Japan procedure established by law",
  [
    { head: "USSR", cells: [{ text: "Fundamental Duties", step: 1 }, { text: "model for Five-Year Plans", step: 2, tone: "muted" }] },
    { head: "France", cells: [{ text: "the idea of a republic", step: 3 }, { text: "liberty, equality, fraternity", step: 3 }] },
    { head: "Weimar Germany", cells: [{ text: "rights suspended in emergency", step: 4 }] },
    { head: "South Africa", cells: [{ text: "amendment procedure", step: 5 }, { text: "Rajya Sabha elections", step: 5 }] },
    { head: "Japan", cells: [{ text: "procedure established by law", step: 6 }] },
  ],
  { headW: 3.3 },
);

export const act1935Legacy = fig(
  "The Government of India Act, 1935, source of much of the structure and some wording, gives four features: the federal scheme with lists of powers, the Governor at the head of a province, the emergency provisions, and the public service commissions",
  [0.75, 5.7],
  [
    box([5, 5.2], 6.0, "Govt of India Act, 1935", 1),
    text([5, 4.57], "much of the structure, some wording", 1),
    seg([1.0, 5.2], [2.0, 5.2], 2),
    // The spine grows with the rows, so it never hangs below the last row shown.
    seg([1.0, 5.2], [1.0, 3.95], 2),
    arrow([1.0, 3.95], [1.45, 3.95], 2),
    box([5.65, 3.95], 8.4, "Federal scheme: lists of powers", 2),
    seg([1.0, 3.95], [1.0, 3.05], 3),
    arrow([1.0, 3.05], [1.45, 3.05], 3),
    box([5.65, 3.05], 8.4, "Governor at the head of a province", 3),
    seg([1.0, 3.05], [1.0, 2.15], 4),
    arrow([1.0, 2.15], [1.45, 2.15], 4),
    box([5.65, 2.15], 8.4, "Emergency provisions", 4),
    seg([1.0, 2.15], [1.0, 1.25], 5),
    arrow([1.0, 1.25], [1.45, 1.25], 5),
    box([5.65, 1.25], 8.4, "Public service commissions", 5),
  ],
);

/** How hard each kind of provision is to amend, easiest at the top. */
const ladder = (s: { flexible: number; simple: number; states: number }, dy = 0): FigureElement[] => [
  text([4.5, r(4.75 + dy)], "partly flexible, partly rigid", s.flexible),
  box([4.5, r(4.1 + dy)], 8.2, "Simple majority: some provisions", s.simple, "good"),
  box([4.5, r(3.2 + dy)], 8.2, "Special majority: most", s.simple),
  box([4.5, r(2.3 + dy)], 8.2, "Special majority + half the states", s.states, "bad"),
  arrow([9.3, r(4.3 + dy)], [9.3, r(2.1 + dy)], s.simple),
  text([9.3, r(4.6 + dy)], "harder", s.simple),
];

export const salientFeatures = fig(
  "Salient features: written, the world's longest; partly flexible, partly rigid, as a ladder from simple majority for some provisions, to special majority for most, to special majority plus half the states, each harder to use; federal with a unitary bias; the supreme law",
  [0.5, 6.45],
  [
    box([5, 6.0], 6.6, "Written; the world's longest", 1),
    ...ladder({ flexible: 2, simple: 3, states: 4 }),
    box([2.5, 1.0], 4.8, "Federal, unitary bias", 5),
    box([7.5, 1.0], 4.8, "Supreme law", 6, "good"),
  ],
);

function realPower(alt: string, s: { pres: number; advise: number; acts: number; ls: number; labels: number; verdict?: number }): Figure {
  const els: FigureElement[] = [
    box([3.6, 6.0], 3.6, "President", s.pres, "muted"),
    side([5.6, 6.15], "Article 53", "e", s.pres),
    side([5.6, 5.75], "nominal head", "e", s.labels),
    arrow([3.6, 4.4], [3.6, 5.6], s.advise),
    side([3.4, 5.0], "aid and advise", "w", s.advise),
    side([3.8, 5.15], "Article 74", "e", s.advise),
    side([3.8, 4.75], "must act on it", "e", s.acts),
    box([3.6, 4.05], 6.0, "Council of Ministers, PM", s.advise, "good"),
    side([6.8, 4.05], "real power", "e", s.labels, "good"),
    arrow([3.6, 3.7], [3.6, 2.5], s.ls),
    side([3.4, 3.1], "responsible to", "w", s.ls),
    side([3.8, 3.1], "Article 75(3)", "e", s.ls),
    box([3.6, 2.15], 3.4, "Lok Sabha", s.ls),
  ];
  if (s.verdict) els.push(box([5, 1.0], 7.0, "Parliamentary democracy", s.verdict, "good"));
  return fig(alt, [s.verdict ? 0.5 : 1.6, 6.5], els);
}

const REAL_POWER_ALT =
  "The President, Article 53, a nominal head; the Council of Ministers headed by the PM gives aid and advice under Article 74, and the President must act on it; the Council, with real power, is responsible to the Lok Sabha under Article 75(3)";
export const realPowerFormal = realPower(REAL_POWER_ALT, { pres: 1, advise: 2, acts: 3, ls: 4, labels: 5 });
export const realPowerWorked = realPower(`${REAL_POWER_ALT}; this is parliamentary democracy`, { pres: 1, advise: 2, acts: 2, ls: 2, labels: 3, verdict: 3 });

// ==== C03 The Preamble ======================================================================================

function preambleParts(alt: string, s: { who: number; what: number; aims: number }, bottom: FigureElement[], y0: number): Figure {
  return fig(alt, [y0, 7.45], [
    box([5, 7.0], 6.4, "Preamble: before Article 1"),
    box([5, 6.0], 5.8, "We, the people of India", s.who),
    box([1.7, 4.8], 3.1, "Sovereign", s.what),
    box([5, 4.8], 3.1, "Socialist", s.what),
    box([8.3, 4.8], 3.1, "Secular", s.what),
    box([3.35, 3.95], 3.1, "Democratic", s.what),
    box([6.65, 3.95], 3.1, "Republic", s.what),
    box([1.29, 2.6], 2.38, "Justice", s.aims, "good"),
    box([3.73, 2.6], 2.38, "Liberty", s.aims, "good"),
    box([6.17, 2.6], 2.38, "Equality", s.aims, "good"),
    box([8.61, 2.6], 2.38, "Fraternity", s.aims, "good"),
    ...bottom,
  ]);
}

export const preambleIdea = preambleParts(
  "The Preamble, before Article 1, in rows: who gives it, “We, the people of India”; the five words for the state, sovereign, socialist, secular, democratic, republic; the four aims, justice, liberty, equality, fraternity; then the articles that work out these aims; and a note that three words were added in 1976",
  { who: 2, what: 3, aims: 4 },
  [box([5, 1.35], 6.6, "Articles work out these aims", 5), text([5, 0.55], "1976: three words added", 6)],
  0.25,
);

export const preambleWorked = preambleParts(
  "The Preamble split into four parts: who gives it, “We, the people of India”; what kind of state, sovereign, socialist, secular, democratic, republic; its aims, justice, liberty, equality, fraternity; and when it was adopted, 26 November 1949",
  { who: 1, what: 2, aims: 3 },
  [box([5, 1.35], 6.6, "Adopted 26 November 1949", 4, "muted")],
  0.9,
);

export const preambleOrder = fig(
  "The Preamble's text in order, top to bottom: We, the people of India; five words for what India is; to secure justice, liberty and equality; to promote fraternity; adopted 26 November 1949",
  [0.35, 6.05],
  [
    box([5, 5.6], 7.8, "We, the people of India", 1),
    arrow([5, 5.25], [5, 4.75], 2),
    box([5, 4.4], 7.8, "five words: what India is", 2),
    arrow([5, 4.05], [5, 3.55], 3),
    box([5, 3.2], 7.8, "secure: justice, liberty, equality", 3),
    arrow([5, 2.85], [5, 2.35], 4),
    box([5, 2.0], 7.8, "promote: fraternity", 4),
    arrow([5, 1.65], [5, 1.15], 5),
    box([5, 0.8], 7.8, "adopted 26 November 1949", 5, "good"),
  ],
);

export const fourIdeals = grouped(
  "A table of the four ideals: justice, social, economic and political; liberty of thought, expression, belief, faith and worship; equality of status and of opportunity; fraternity, assuring the dignity of the individual and the unity and integrity of the Nation; liberty, equality and fraternity came from France",
  [
    { head: "Justice", cells: [{ text: "social, economic, political", step: 1 }] },
    { head: "Liberty", cells: [{ text: "thought, expression, belief", step: 2 }, { text: "faith and worship", step: 2 }] },
    { head: "Equality", cells: [{ text: "of status and of opportunity", step: 3 }] },
    { head: "Fraternity", cells: [{ text: "dignity of the individual", step: 4 }, { text: "unity and integrity of the Nation", step: 4 }] },
    { cells: [{ text: "liberty, equality, fraternity: from France", step: 5, tone: "muted" }] },
  ],
  { headW: 2.5 },
);

export const peopleGiveConstitution = fig(
  "The people of India; the Constituent Assembly acts for them; the Constitution, which the people give to themselves; from it Parliament, the President and the courts get their powers; the Preamble is based on the Objectives Resolution",
  [0.15, 6.85],
  [
    box([5, 6.4], 5.0, "The people of India", 1),
    arrow([5, 6.05], [5, 5.45], 2),
    side([5.2, 5.75], "acts for them", "e", 2),
    box([5, 5.1], 5.0, "Constituent Assembly", 2),
    arrow([5, 4.75], [5, 4.15], 3),
    box([5, 3.8], 3.6, "Constitution", 3, "good"),
    text([5, 3.1], "the people give it to themselves", 3),
    seg([5, 2.75], [5, 2.35], 4),
    seg([1.7, 2.35], [8.3, 2.35], 4),
    arrow([1.7, 2.35], [1.7, 1.85], 4),
    arrow([5, 2.35], [5, 1.85], 4),
    arrow([8.3, 2.35], [8.3, 1.85], 4),
    box([1.7, 1.5], 3.0, "Parliament", 4),
    box([5, 1.5], 3.0, "President", 4),
    box([8.3, 1.5], 3.0, "Courts", 4),
    text([5, 0.45], "Preamble: based on the Objectives Resolution", 5),
  ],
);

export const fiveWords = grouped(
  "A table of the five words: sovereign, no outside power above India; socialist, reduce inequality in a mixed economy; secular, no State religion, all religions equal; democratic, the people elect who governs; republic, an elected head of state for a fixed term; Britain is democratic but not a republic",
  [
    { head: "Sovereign", cells: [{ text: "no outside power above it", step: 1 }] },
    { head: "Socialist", cells: [{ text: "reduce inequality; mixed economy", step: 2 }] },
    { head: "Secular", cells: [{ text: "no State religion; all equal", step: 3 }] },
    { head: "Democratic", cells: [{ text: "people elect who governs", step: 4 }] },
    { head: "Republic", cells: [{ text: "elected head of state, fixed term", step: 5 }] },
    { head: "Britain", headTone: "muted", cells: [{ text: "democratic, but not a republic", step: 6, tone: "muted" }] },
  ],
  { headW: 2.5 },
);

export const amendment42Preamble = fig(
  "Amended under Article 368: the 1949 phrase “sovereign democratic republic”; the 42nd Amendment, 1976 adds socialist, secular and integrity; it is the only amendment to the Preamble, and the 44th Amendment (1978) kept all three words",
  [1.45, 6.75],
  [
    text([5, 6.4], "Amended under Article 368", 1),
    box([5, 5.5], 8.4, "1949: sovereign democratic republic", 2, "muted"),
    arrow([5, 5.15], [5, 4.25], 3),
    side([5.2, 4.7], "42nd Amendment, 1976", "e", 3),
    box([1.7, 3.85], 3.0, "+ socialist", 3, "good"),
    box([5, 3.85], 3.0, "+ secular", 3, "good"),
    box([8.3, 3.85], 3.0, "+ integrity", 4, "good"),
    box([5, 2.6], 7.8, "The only amendment to the Preamble", 5),
    text([5, 1.75], "44th Amendment (1978) kept all three", 6),
  ],
);

export const preambleCases = milestones(
  "Cases on the Preamble: 1960, Berubari, not a part of the Constitution; 1973, Kesavananda Bharati, a part; 1995, the LIC of India case, a part; so it can be amended but not its basic structure; it is non-justiciable; it is used to read unclear articles",
  [
    { date: "1960", text: "Berubari: not a part", step: 1, tone: "bad" },
    { date: "1973", text: "Kesavananda Bharati: a part", step: 2, tone: "good" },
    { date: "1995", text: "LIC of India case: a part", step: 2, tone: "good" },
    { text: "Amendable, but not basic structure", step: 3 },
    { text: "Non-justiciable: not enforced alone", step: 4 },
    { text: "Used to read unclear articles", step: 5 },
  ],
);

// ==== C04 Parts, schedules and key articles =================================================================

export const constitutionBook = fig(
  "The Constitution splits into Parts, numbered I, II, III, which hold the articles, numbered 1, 2, 3, and Schedules, detailed lists at the end; in 1950 it had 395 articles, 22 Parts and 8 Schedules; now 12 Schedules",
  [0.15, 6.05],
  [
    box([5, 5.6], 4.4, "The Constitution"),
    box([2.5, 4.0], 4.7, "Parts: I, II, III ...", 3),
    arrow([4.0, 5.25], [3.0, 4.35], 3),
    box([7.5, 4.0], 4.7, "Schedules", 4),
    arrow([6.0, 5.25], [7.0, 4.35], 4),
    text([7.5, 3.3], "detailed lists", 4),
    box([2.5, 2.6], 4.7, "Articles: 1, 2, 3 ...", 2),
    arrow([2.5, 3.65], [2.5, 2.95], 3),
    box([5, 1.3], 9.4, "1950: 395 articles, 22 Parts, 8 Schedules", 5, "muted"),
    text([5, 0.45], "Now 12 Schedules, after amendments", 6),
  ],
);

export const partsOneToFour = grouped(
  "A table of Parts I to IV: Part I, the Union and its territory, Article 1, and no State may secede; Part II, citizenship; Part III, the Fundamental Rights that courts enforce, with Article 17 ending untouchability and Article 32 to move the Supreme Court; Part IV, the Directive Principles, not enforced",
  [
    { head: "Part I", cells: [{ text: "Union and its territory: Article 1", step: 1 }, { text: "no State may secede", step: 2 }] },
    { head: "Part II", cells: [{ text: "citizenship", step: 3 }] },
    { head: "Part III", cells: [{ text: "Fundamental Rights: courts enforce", step: 4, tone: "good" }, { text: "Article 17 ends untouchability", step: 4 }, { text: "Article 32: move the Supreme Court", step: 5 }] },
    { head: "Part IV", cells: [{ text: "Directive Principles: not enforced", step: 6, tone: "muted" }] },
  ],
  { headW: 2.0 },
);

export const partsIVAtoXX = grouped(
  "A table of later Parts: Part IVA, the Fundamental Duties, Article 51A; Part V, the Union; Part VI, the States; Part IX, Panchayats; Part IXA, Municipalities, both added by the 73rd and 74th Amendments (1992); Part XVIII, emergency, Articles 352 to 360; Part XX, amendment, Article 368",
  [
    { head: "Part IVA", cells: [{ text: "Fundamental Duties, Article 51A", step: 1 }] },
    { head: "Part V", cells: [{ text: "the Union", step: 2 }] },
    { head: "Part VI", cells: [{ text: "the States", step: 2 }] },
    { head: "Part IX", cells: [{ text: "Panchayats", step: 3 }] },
    { head: "Part IXA", cells: [{ text: "Municipalities", step: 3 }] },
    { cells: [{ text: "IX and IXA: 73rd, 74th Amendments (1992)", step: 4, tone: "muted" }] },
    { head: "Part XVIII", cells: [{ text: "Emergency: Articles 352 to 360", step: 5 }] },
    { head: "Part XX", cells: [{ text: "Amendment: Article 368", step: 6 }] },
  ],
  { headW: 2.5 },
);

export const schedulesOneToSix = grouped(
  "A table of the First to Sixth Schedules: names and territories of States; salaries of the President, Governors and others; forms of oaths; Rajya Sabha seats for each State; Scheduled Areas and Tribes; autonomous district councils in Assam, Meghalaya, Tripura and Mizoram",
  [
    { head: "First", cells: [{ text: "names and territories of States", step: 1 }] },
    { head: "Second", cells: [{ text: "salaries of President, Governors", step: 2 }] },
    { head: "Third", cells: [{ text: "forms of oaths", step: 3 }] },
    { head: "Fourth", cells: [{ text: "Rajya Sabha seats for each State", step: 4 }] },
    { head: "Fifth", cells: [{ text: "Scheduled Areas and Tribes", step: 5 }] },
    { head: "Sixth", cells: [{ text: "autonomous district councils", step: 6 }, { text: "Assam, Meghalaya, Tripura, Mizoram", step: 6 }] },
  ],
  { headW: 2.0, header: ["Schedule", "What it holds"] },
);

export const seventhScheduleLists = fig(
  "The Seventh Schedule, under Article 246, splits law-making into three Lists: the Union List for Parliament, such as defence; the State List for the State, such as police; the Concurrent List for both, such as education since 1976",
  [1.5, 5.1],
  [
    box([5, 4.6], 7.4, "Seventh Schedule: Article 246", 1),
    arrow([3.2, 4.25], [1.8, 3.55], 2),
    box([1.5, 3.2], 2.8, "Union List", 2),
    text([1.5, 2.45], "Parliament", 2),
    text([1.5, 1.85], "defence", 2),
    arrow([5, 4.25], [4.6, 3.55], 3),
    box([4.6, 3.2], 2.8, "State List", 3),
    text([4.6, 2.45], "the State", 3),
    text([4.6, 1.85], "police", 3),
    arrow([6.8, 4.25], [8.0, 3.55], 4),
    box([8.1, 3.2], 3.5, "Concurrent List", 4),
    text([8.1, 2.45], "both", 4),
    text([8.1, 1.85], "education, since 1976", 4),
  ],
);

export const officialLanguage = fig(
  "Part XVII on the official language: Article 343 makes Hindi in Devanagari the Union's official language; no national language is named; English stayed for 15 years, then by law; the Eighth Schedule's languages as bars, 14 in 1950 and 22 since 2003",
  [0.25, 6.5],
  [
    box([5, 6.0], 6.6, "Part XVII: official language", 1),
    box([5, 5.0], 7.6, "Article 343: Hindi in Devanagari", 2, "good"),
    box([5, 4.0], 6.4, "No national language named", 3, "bad"),
    box([5, 3.0], 7.4, "English: 15 years, then by law", 4),
    text([5, 2.2], "Eighth Schedule languages", 5),
    box([3.29, 1.45], 5.98, "14 in 1950", 5, "muted", 0.6),
    box([5, 0.7], 9.4, "22 since 2003", 5, "good", 0.6),
  ],
);

export const schedulesAdded = milestones(
  "Schedules added, 8 in 1950 to 12 now: 1951, the Ninth shields land-reform laws; 1985, the Tenth, anti-defection; 1992, the Eleventh, 29 subjects for panchayats, and the Twelfth, 18 subjects for municipalities; 2007, I.R. Coelho makes laws added after 1973 reviewable",
  [
    { date: "1951", text: "Ninth: land-reform laws shielded", step: 1 },
    { date: "1985", text: "Tenth: anti-defection law", step: 3 },
    { date: "1992", text: "Eleventh: 29 subjects, panchayats", step: 5 },
    { date: "1992", text: "Twelfth: 18 subjects, municipalities", step: 6 },
    { date: "2007", text: "Coelho: post-1973 laws reviewable", step: 2, tone: "muted" },
  ],
  { title: "8 Schedules in 1950; 12 now" },
);

export const whereToLook = grouped(
  "A table of where to look: Rajya Sabha seats, the Fourth Schedule; a judge's oath, the Third Schedule; a national emergency, Part XVIII, starting with Article 352",
  [
    { head: "Rajya Sabha seats", cells: [{ text: "Fourth Schedule", step: 1 }] },
    { head: "A judge's oath", cells: [{ text: "Third Schedule", step: 2 }] },
    { head: "National emergency", cells: [{ text: "Part XVIII", step: 3 }, { text: "Article 352, its first", step: 4 }] },
  ],
  { headW: 4.4 },
);

// ==== C05 Union, states and the three lists =================================================================

export const federationIdea = fig(
  "A federation with two levels: the Union (the Centre), a strong Centre, which runs the Union Territories directly; the Seventh Schedule's three Lists between them; a row of states; Article 1 calls India a Union of States that none may leave",
  [0.55, 6.6],
  [
    text([5, 6.3], "A federation: two levels of government"),
    box([2.6, 5.2], 4.6, "Union (the Centre)", 2, "good"),
    text([2.6, 4.5], "a strong Centre", 5),
    box([7.75, 5.2], 4.1, "Union Territories", 6, "muted"),
    arrow([4.9, 5.2], [5.7, 5.2], 6),
    text([7.75, 4.5], "run directly", 6),
    box([5, 3.4], 6.6, "Seventh Schedule: three Lists", 4),
    ...[1, 3, 5, 7, 9].map((x) => box([x, 1.8], 1.7, "State", 2)),
    text([5, 0.85], "Article 1: a Union of States; none may leave", 3),
  ],
);

export const reshapingStates = fig(
  "Reshaping states: the President recommends the bill and sends it to the state legislature for its views, which do not bind; Parliament passes the law, which under Article 4 is not an amendment and needs a simple majority; under Article 3 a new state, or a new area, boundary or name; Article 2 admits or sets up new states",
  [0.05, 6.85],
  [
    text([5, 6.55], "Indestructible Union, destructible states"),
    box([5, 5.6], 7.0, "President recommends the bill", 4),
    arrow([5, 5.25], [5, 4.55], 4),
    box([5, 4.2], 7.0, "State legislature gives views", 4, "muted"),
    arrow([5, 3.85], [5, 3.15], 4),
    side([5.2, 3.5], "views do not bind", "e", 5),
    box([5, 2.8], 7.0, "Parliament passes the law", 4),
    text([5, 2.15], "Article 4: not an amendment; simple majority", 6),
    arrow([5, 1.9], [5, 1.45], 4),
    box([5, 1.1], 9.4, "Article 3: new state, area, boundary, name", 3, "good"),
    text([5, 0.35], "Article 2: admit or set up new states", 2),
  ],
);

export const threeListsSubjects = fig(
  "Three columns of subjects: the Union List, defence, foreign affairs, railways; the State List, police, public order, agriculture; the Concurrent List, criminal law, education, forests; in 1976 education and forests moved to the Concurrent List; under Article 254 Parliament's law prevails, unless the state law has the President's assent",
  [1.1, 6.0],
  [
    box([1.6, 5.5], 3.0, "Union List", 1),
    text([1.6, 4.7], "defence", 1),
    text([1.6, 4.1], "foreign affairs", 1),
    text([1.6, 3.5], "railways", 1),
    box([4.8, 5.5], 3.0, "State List", 2),
    text([4.8, 4.7], "police", 2),
    text([4.8, 4.1], "public order", 2),
    text([4.8, 3.5], "agriculture", 2),
    box([8.2, 5.5], 3.5, "Concurrent List", 3),
    text([8.2, 4.7], "criminal law", 3),
    text([8.2, 4.1], "education", 3, "good"),
    text([8.2, 3.5], "forests", 3, "good"),
    text([5, 2.75], "1976: education, forests moved to Concurrent", 4),
    text([5, 2.05], "Article 254: Parliament's law prevails", 5),
    text([5, 1.4], "unless the state law has President's assent", 6),
  ],
);

export const strongCentre = grouped(
  "A table of what makes the Centre strong: Article 248, residuary powers to Parliament; Article 249, a State subject if two-thirds of the Rajya Sabha so resolve; Article 252, a law when two or more states ask; Article 155, the President appoints Governors; single citizenship; one judiciary and all-India services",
  [
    { cells: [{ text: "Powers that make the Centre strong", tone: "muted" }] },
    { head: "Article 248", cells: [{ text: "residuary powers to Parliament", step: 1 }] },
    { head: "Article 249", cells: [{ text: "Rajya Sabha (2/3): State subject", step: 2 }] },
    { head: "Article 252", cells: [{ text: "two or more states ask for a law", step: 3 }] },
    { head: "Article 155", cells: [{ text: "President appoints Governors", step: 4 }] },
    { cells: [{ text: "Single citizenship", step: 5 }, { text: "One judiciary; all-India services", step: 6 }] },
  ],
  { headW: 2.6 },
);

export const moneyFinance = fig(
  "Revenues and loans go into the Consolidated Fund, Article 266, and leave only under a law; the Contingency Fund, Article 267, is at the President's disposal; the Finance Commission, Article 280, every fifth year, a chairman and four others, recommends the shares of taxes for the Union and the states, and only advises",
  [0.05, 6.25],
  [
    box([2.3, 5.8], 4.3, "Revenues and loans", 1, "muted"),
    arrow([4.45, 5.8], [5.4, 5.8], 1),
    box([7.6, 5.8], 4.4, "Consolidated Fund", 1, "good"),
    text([7.6, 5.05], "out only under a law", 1),
    text([2.3, 5.05], "Article 266", 1),
    box([7.6, 4.15], 4.4, "Contingency Fund", 2),
    text([7.6, 3.4], "at the President's disposal", 2),
    text([2.3, 4.15], "Article 267", 2),
    box([5, 1.85], 4.4, "Finance Commission", 3),
    text([2.3, 2.65], "every fifth year", 3),
    text([7.4, 2.65], "chairman + 4 others", 4),
    text([1.4, 1.85], "Article 280", 3),
    text([8.6, 1.85], "advises only", 6),
    arrow([3.6, 1.5], [2.6, 0.85], 5),
    arrow([6.4, 1.5], [7.4, 0.85], 5),
    box([2.0, 0.5], 2.2, "Union", 5),
    box([8.0, 0.5], 2.2, "States", 5),
    text([5, 0.5], "share of taxes", 5),
  ],
);

export const sarkaria = fig(
  "Article 263's Inter-State Council; the Sarkaria Commission, 1983 to 88, and its three recommendations: a permanent Inter-State Council, set up in 1990; keep Governors, consulting the Chief Minister; use Article 356 only as a last resort",
  [0.35, 5.85],
  [
    box([5, 5.4], 7.6, "Article 263: Inter-State Council", 1),
    box([5, 4.1], 6.8, "Sarkaria Commission, 1983–88", 2),
    seg([1.6, 4.1], [0.8, 4.1], 3),
    seg([0.8, 4.1], [0.8, 3.0], 3),
    arrow([0.8, 3.0], [1.2, 3.0], 3),
    box([5.5, 3.0], 8.6, "Permanent Inter-State Council: 1990", 3, "good"),
    seg([0.8, 3.0], [0.8, 1.9], 4),
    arrow([0.8, 1.9], [1.2, 1.9], 4),
    box([5.5, 1.9], 8.6, "Keep Governors; consult Chief Minister", 4),
    seg([0.8, 1.9], [0.8, 0.8], 5),
    arrow([0.8, 0.8], [1.2, 0.8], 5),
    box([5.5, 0.8], 8.6, "Article 356 only as a last resort", 5),
  ],
);

export const linguisticStates = milestones(
  "States drawn by language: 1953, Andhra State for Telugu speakers, and the States Reorganisation Commission under Fazl Ali; 1956, the States Reorganisation Act; 1960, Maharashtra and Gujarat; 1963, Nagaland; 1966, Haryana; 1975, Sikkim; 1987, Goa; 2000, Chhattisgarh, Uttarakhand and Jharkhand; 2014, Telangana",
  [
    { date: "1953", text: "Andhra State, for Telugu speakers", step: 1 },
    { text: "Reorganisation Commission (Fazl Ali)", step: 2 },
    { date: "1956", text: "States Reorganisation Act", step: 3, tone: "good" },
    { date: "1960", text: "Maharashtra and Gujarat", step: 4 },
    { date: "1963", text: "Nagaland", step: 4, date2: "1966", text2: "Haryana" },
    { date: "1975", text: "Sikkim", step: 4, date2: "1987", text2: "Goa" },
    { date: "2000", text: "Chhattisgarh, Uttarakhand, Jharkhand", step: 5 },
    { date: "2014", text: "Telangana", step: 5 },
  ],
);

export const article371A = fig(
  "Articles 371 to 371J make special provisions for some states; Article 371A (1962) for Nagaland protects Naga customs and customary law, land and its resources, and lets Acts of Parliament on these apply only if the Assembly so resolves",
  [0.15, 5.25],
  [
    box([5, 4.8], 8, "Articles 371 to 371J: some states", 1),
    arrow([5, 4.45], [5, 3.95], 2),
    box([5, 3.6], 7.0, "Article 371A (1962): Nagaland", 2, "good"),
    seg([1.5, 3.6], [0.8, 3.6], 2),
    seg([0.8, 3.6], [0.8, 2.5], 2),
    arrow([0.8, 2.5], [1.2, 2.5], 2),
    box([5.5, 2.5], 8.6, "Naga customs and customary law", 2),
    seg([0.8, 2.5], [0.8, 1.55], 3),
    arrow([0.8, 1.55], [1.2, 1.55], 3),
    box([5.5, 1.55], 8.6, "Land and its resources", 3),
    seg([0.8, 1.55], [0.8, 0.6], 4),
    arrow([0.8, 0.6], [1.2, 0.6], 4),
    box([5.5, 0.6], 8.6, "Acts apply only if Assembly resolves", 4),
  ],
);

export const unionTerritories = fig(
  "The President appoints an administrator, also called a Lieutenant Governor, with no fixed term, who administers a Union Territory; Parliament may make its laws on any subject; Delhi and Puducherry also have their own legislature",
  [1.3, 6.85],
  [
    box([2.4, 6.4], 3.0, "President", 1),
    arrow([2.4, 6.05], [2.4, 5.15], 1),
    side([2.6, 5.6], "appoints", "e", 1),
    box([2.4, 4.8], 3.6, "Administrator", 1),
    side([4.4, 5.0], "or Lieutenant Governor", "e", 2),
    side([4.4, 4.6], "no fixed term", "e", 3),
    arrow([2.4, 4.45], [2.4, 3.55], 1),
    side([2.6, 4.0], "administers", "e", 1),
    box([2.4, 3.2], 4.0, "Union Territory", 1, "good"),
    box([7.6, 3.2], 3.0, "Parliament", 4),
    arrow([6.1, 3.2], [4.4, 3.2], 4),
    text([7.6, 2.5], "laws on any subject", 4),
    text([5, 1.6], "Delhi, Puducherry: own legislature", 5),
  ],
);

export const legislativeCouncils = fig(
  "A state has a Legislative Assembly and may also have a Legislative Council, only in some states; the Assembly passes a resolution by a majority of its total members and two-thirds of those present and voting; then Parliament makes a law under Article 169, by a simple majority, as it is not an amendment",
  [0.75, 6.25],
  [
    box([2.6, 5.8], 4.8, "Legislative Assembly", 1),
    box([7.5, 5.8], 4.7, "Legislative Council", 1, "muted"),
    text([7.5, 5.1], "only in some states", 6),
    arrow([2.6, 5.45], [3.6, 4.35], 3),
    box([5, 4.0], 7.2, "Assembly resolution asks for it", 3),
    text([5, 3.3], "majority of total members, and", 4),
    text([5, 2.85], "two-thirds present and voting", 4),
    arrow([1.5, 3.65], [1.5, 2.15], 3),
    box([5, 1.8], 8.0, "Article 169: Parliament's law", 2, "good"),
    text([5, 1.05], "simple majority; not an amendment", 5),
  ],
);

export const statesOrder = milestones(
  "Four states in the order they were formed: 1963, Nagaland, out of Assam; 1966, Haryana, out of Punjab; 1987, Goa, once part of a Union Territory; 2014, Telangana, out of Andhra Pradesh",
  [
    { date: "1963", text: "Nagaland, out of Assam", step: 1 },
    { date: "1966", text: "Haryana, out of Punjab", step: 2 },
    { date: "1987", text: "Goa, once part of a Union Territory", step: 3 },
    { date: "2014", text: "Telangana, out of Andhra Pradesh", step: 4 },
  ],
);

// ==== C06 Emergency provisions ==============================================================================

export const emergencyIdea = fig(
  "In a crisis the Centre takes wider powers and the federal system works more like a unitary one; three emergencies: national, Article 352, President's rule, Article 356, and financial, Article 360; the President proclaims and Parliament approves; some rights may be suspended but never Articles 20 and 21; the 44th Amendment (1978) added safeguards",
  [0.6, 6.7],
  [
    text([5, 6.4], "A crisis: the Centre takes wider powers"),
    box([5, 5.5], 5.4, "federal → more unitary", 2),
    box([1.45, 4.2], 2.6, "National", 3, "bad"),
    box([5, 4.2], 3.9, "President's rule", 3, "bad"),
    box([8.55, 4.2], 2.6, "Financial", 3, "bad"),
    text([1.45, 3.5], "Article 352", 3),
    text([5, 3.5], "Article 356", 3),
    text([8.55, 3.5], "Article 360", 3),
    box([5, 2.4], 9.4, "President proclaims; Parliament approves", 4),
    text([5, 1.5], "Some rights suspended; never Articles 20, 21", 5),
    text([5, 0.9], "44th Amendment (1978) added safeguards", 6),
  ],
);

export const threeEmergencies = grouped(
  "A table of the three emergencies in Part XVIII, Articles 352 to 360: Article 352, a national emergency on war, external aggression or armed rebellion; Article 356, President's rule when a state's government cannot go on; Article 360, a financial emergency when financial stability is threatened; the President proclaims on the ministers' advice; each lapses unless both Houses approve in time",
  [
    { head: "Article 352", headTone: "bad", cells: [{ text: "national emergency", step: 2 }, { text: "war, aggression, armed rebellion", step: 2 }] },
    { head: "Article 356", headTone: "bad", cells: [{ text: "President's rule in a state", step: 3 }, { text: "state government cannot go on", step: 3 }] },
    { head: "Article 360", headTone: "bad", cells: [{ text: "financial emergency", step: 4 }, { text: "financial stability threatened", step: 4 }] },
    { cells: [{ text: "President proclaims, on ministers' advice", step: 5, tone: "muted" }, { text: "lapses unless both Houses approve in time", step: 6, tone: "muted" }] },
  ],
  { headW: 2.6, title: "Part XVIII: Articles 352 to 360", titleStep: 1 },
);

export const proclaimNational = fig(
  "Grounds for a national emergency: war, external aggression and armed rebellion, which replaced internal disturbance in 1978; it may be proclaimed before the danger strikes, for the whole of India or a part, and only on the Cabinet's written decision",
  [0.35, 6.05],
  [
    box([0.9, 5.6], 1.6, "War", 1),
    box([4.1, 5.6], 4.5, "External aggression", 1),
    box([8.2, 5.6], 3.5, "Armed rebellion", 1, "good"),
    box([7.65, 4.1], 4.6, "Internal disturbance", 2, "bad"),
    arrow([8.2, 4.45], [8.2, 5.25], 2),
    side([8.0, 4.85], "replaced in 1978", "w", 2),
    box([5, 2.8], 8.6, "May proclaim before the danger strikes", 3),
    box([5, 1.8], 7.2, "Whole of India, or only a part", 4),
    box([5, 0.8], 8.6, "Only on the Cabinet's written decision", 5),
  ],
);

export const approvalNational = fig(
  "A time bar from the proclamation: both Houses approve within 1 month by a special majority, or, if the Lok Sabha is dissolved, the Rajya Sabha keeps it alive; then 6 months, then 6 more months with fresh approval, with no upper limit",
  [1.05, 4.65],
  [
    box([1.35, 3.6], 1.9, "1 month", 1, "muted"),
    box([3.95, 3.6], 3.3, "6 months", 4, "good"),
    box([7.25, 3.6], 3.3, "6 more months", 5, "good"),
    arrow([8.9, 3.6], [9.85, 3.6], 6),
    text([1.35, 4.3], "both Houses approve", 1),
    text([8.5, 4.3], "no upper limit", 6),
    text([1.1, 2.9], "from proclamation"),
    text([7.25, 2.9], "fresh approval", 5),
    text([5, 2.0], "special majority in each House", 2),
    text([5, 1.35], "Lok Sabha dissolved? Rajya Sabha approves", 3),
  ],
);

export const endingNational = fig(
  "Ending a national emergency: the President may revoke it any time without approval; one-tenth of the Lok Sabha give notice, a special sitting follows within 14 days, and a Lok Sabha resolution disapproving it, by simple majority, means the President must revoke it",
  [0.6, 6.7],
  [
    box([5, 6.2], 7.8, "One-tenth of Lok Sabha give notice", 4),
    arrow([5, 5.85], [5, 5.05], 5),
    side([5.2, 5.45], "within 14 days", "e", 5),
    box([5, 4.7], 6.8, "Special sitting of Lok Sabha", 5),
    arrow([5, 4.35], [5, 3.55], 5),
    box([5, 3.2], 8.2, "Lok Sabha resolution disapproving", 2, "bad"),
    arrow([5, 2.85], [5, 2.05], 2),
    side([4.8, 2.45], "must revoke", "w", 2),
    side([5.2, 2.45], "simple majority", "e", 3),
    box([5, 1.7], 7.6, "President revokes the emergency", 1, "good"),
    text([5, 0.9], "may revoke any time; needs no approval", 1),
  ],
);

export const effectsUnionStates = grouped(
  "A table of effects on the Union and states: Article 353, the Union directs the states' executive; Article 250, Parliament makes laws on the State List, which lapse 6 months after it ends; Article 354, the President changes revenue shares; Article 83, the Lok Sabha's term extended a year at a time, not past 6 months after it ends",
  [
    { head: "Article 353", cells: [{ text: "Union directs states' executive", step: 1 }] },
    { head: "Article 250", cells: [{ text: "Parliament: laws on State List", step: 2 }, { text: "lapse 6 months after it ends", step: 3, tone: "muted" }] },
    { head: "Article 354", cells: [{ text: "President changes revenue shares", step: 4 }] },
    { head: "Article 83", cells: [{ text: "Lok Sabha term: a year at a time", step: 5 }, { text: "not past 6 months after it ends", step: 6, tone: "muted" }] },
  ],
  { headW: 2.6 },
);

export const effectsRights = grouped(
  "A table of effects on rights: Article 358 suspends the Article 19 freedoms, only for war or external aggression; Article 359 lets an order suspend court remedies; never Articles 20 and 21: Article 20, conviction for offences, and Article 21, life and personal liberty",
  [
    { head: "Article 358", cells: [{ text: "Article 19 freedoms suspended", step: 1, tone: "bad" }, { text: "only war or external aggression", step: 2 }] },
    { head: "Article 359", cells: [{ text: "order suspends court remedies", step: 3, tone: "bad" }] },
    { cells: [{ text: "Never Articles 20 and 21 (44th)", step: 4, tone: "good" }] },
    { head: "Article 20", headTone: "good", cells: [{ text: "conviction for offences", step: 5, tone: "good" }] },
    { head: "Article 21", headTone: "good", cells: [{ text: "life and personal liberty", step: 5, tone: "good" }] },
  ],
  { headW: 2.6 },
);

export const emergencies1962to1975 = milestones(
  "National emergencies: October 1962, external aggression in the war with China; December 1971, external aggression in the war with Pakistan; June 1975, internal disturbance, the only time on that ground, removed in 1978; the press was censored and leaders jailed",
  [
    { date: "Oct 1962", text: "External aggression: China war", step: 1 },
    { date: "Dec 1971", text: "External aggression: Pakistan war", step: 2 },
    { date: "Jun 1975", text: "Internal disturbance", step: 3, tone: "bad" },
    { text: "Only time; ground removed in 1978", step: 4 },
    { text: "Press censored, leaders jailed", step: 5, tone: "bad" },
  ],
  { dateW: 2.15 },
);

export const presidentsRule = fig(
  "President's rule under Article 356: on the Governor's report or otherwise; the President takes the executive and Parliament makes the state's laws; the High Court stays untouched; both Houses approve within 2 months by simple majority; 6 months at a time, 3 years at most; the President may revoke it any time",
  [0.05, 6.75],
  [
    box([5, 6.3], 7.2, "Governor's report, or otherwise", 1, "muted"),
    arrow([5, 5.95], [5, 5.35], 1),
    box([5, 5.0], 6.6, "President's rule in the state", 1, "bad"),
    arrow([3.5, 4.65], [2.6, 4.05], 2),
    arrow([6.5, 4.65], [7.4, 4.05], 2),
    box([2.55, 3.7], 4.7, "President: executive", 2),
    box([7.45, 3.7], 4.9, "Parliament: state laws", 2),
    text([5, 2.85], "The High Court stays untouched", 3),
    box([5, 2.0], 8.2, "Approve in 2 months, simple majority", 4),
    box([5, 1.1], 8.2, "6 months at a time, 3 years at most", 5),
    text([5, 0.35], "President may revoke it any time", 6),
  ],
);

export const limitsPresidentsRule = fig(
  "A 3-year bar of President's rule: past the first year it needs a national emergency in force and the Election Commission's certificate; S. R. Bommai (1994): courts can review it, strike it down and restore the government; the majority is tested on the Assembly floor; dissolve only after Parliament approves",
  [0.1, 6.45],
  [
    box([1.935, 6.0], 3.07, "first year", undefined, "good"),
    box([6.535, 6.0], 6.13, "years 2 and 3: conditions", 1, "bad"),
    text([3.47, 5.3], "1 year"),
    text([9.6, 5.3], "3 years"),
    text([1.45, 3.95], "past one year", 1),
    box([6.4, 4.4], 7.0, "National emergency in force", 1),
    box([6.4, 3.5], 7.0, "Election Commission certifies", 2),
    box([5, 2.35], 9.0, "S. R. Bommai (1994): courts can review", 3, "good"),
    text([5, 1.6], "may strike down, restore the government", 4),
    text([5, 1.0], "majority tested on the Assembly floor", 5),
    text([5, 0.4], "dissolve only after Parliament approves", 6),
  ],
);

export const emergencyCompare = fig(
  "A table comparing the emergencies: national, approve in 1 month, no upper limit; President's rule, 2 months, up to 3 years; financial, 2 months, lasts until revoked; no financial emergency so far",
  [0.2, 4.45],
  [
    box([5.05, 4.0], 2.4, "approve in", undefined, "muted"),
    box([8.15, 4.0], 3.6, "lasts", undefined, "muted"),
    box([1.9, 3.1], 3.7, "National", undefined, "muted"),
    box([5.05, 3.1], 2.4, "1 month", undefined, "muted"),
    box([8.15, 3.1], 3.6, "no upper limit", undefined, "muted"),
    box([1.9, 2.2], 3.7, "President's rule", undefined, "muted"),
    box([5.05, 2.2], 2.4, "2 months", undefined, "muted"),
    box([8.15, 2.2], 3.6, "up to 3 years", undefined, "muted"),
    box([1.9, 1.3], 3.7, "Financial", 1, "good"),
    box([5.05, 1.3], 2.4, "2 months", 1, "good"),
    box([8.15, 1.3], 3.6, "until revoked", 2, "good"),
    text([5, 0.45], "No financial emergency so far", 6),
  ],
);

const SPELL = 1.5667;
const spell = (i: number, step: number, tone: Tone): FigureElement =>
  box([r(0.3 + SPELL * (i + 0.5)), 3.8], SPELL, ["1st", "2nd", "3rd", "4th", "5th", "6th"][i], step, tone);

export const presidentsRuleExtension = fig(
  "Six-month spells of President's rule up to 3 years: the 1st and 2nd approved; the 3rd goes past one year, so it needs both a national emergency in force and the Election Commission's certificate; never beyond 3 years in all",
  [0.1, 4.85],
  [
    text([5, 4.55], "six-month spells of President's rule"),
    spell(0, 1, "good"),
    spell(1, 1, "good"),
    spell(2, 2, "bad"),
    spell(3, 5, "muted"),
    spell(4, 5, "muted"),
    spell(5, 5, "muted"),
    text([3.433, 3.0], "1 year"),
    text([9.7, 3.0], "3 years"),
    text([1.4, 1.65], "needs both:", 3),
    box([6.3, 2.1], 7.0, "National emergency in force", 3),
    box([6.3, 1.2], 7.0, "Election Commission certifies", 4),
    text([5, 0.4], "never beyond 3 years in all", 5),
  ],
);

// ==== C07 Amending the Constitution =========================================================================

export const amendIdea = fig(
  "To amend is to add, vary or repeal a provision, under Article 368 in Part XX; the Constitution is partly flexible and partly rigid, a ladder from simple majority, to special majority, to special majority plus half the states, each harder; no amendment may destroy the basic structure",
  [0.15, 6.6],
  [
    text([5, 6.3], "Amend: add, vary or repeal a provision"),
    box([5, 5.4], 5.2, "Article 368, in Part XX", 2),
    ...ladder({ flexible: 4, simple: 4, states: 5 }, -0.4),
    box([5, 0.6], 9.2, "Basic structure: no amendment may destroy", 6, "bad"),
  ],
);

export const threeWays = grouped(
  "A table of three ways to amend: simple majority, for Articles 2 to 4, 11, 100 and 169, laws not deemed amendments; special majority, for most of it, the rights too; special majority plus the states, for federal provisions",
  [
    { head: "Simple majority", headStep: 1, headTone: "good", cells: [{ text: "Articles 2-4, 11, 100, 169", step: 2, tone: "good" }, { text: "not deemed amendments", step: 3, tone: "good" }] },
    { head: "Special majority", cells: [{ text: "most of it, rights too", step: 4 }] },
    { head: "Special + states", headTone: "bad", cells: [{ text: "federal provisions", step: 5, tone: "bad" }] },
  ],
  { headW: 3.9 },
);

export const specialMajority = fig(
  "The special majority, in each House separately: part one, over half of all members; part two, two-thirds of those present and voting; the bill passes only if both are met; with under three-quarters present, part one is the harder; an ordinary bill needs a simple majority",
  [0.2, 5.6],
  [
    text([5, 5.3], "In each House, separately", 1),
    box([5, 4.4], 8.4, "Part one: over half of all members", 2),
    box([5, 3.4], 8.4, "Part two: 2/3 of present and voting", 3),
    arrow([5, 3.05], [5, 2.65], 4),
    box([5, 2.3], 6.4, "Pass only if both are met", 4, "good"),
    text([5, 1.55], "under 3/4 present: part one is harder", 5),
    box([5, 0.65], 7.2, "Ordinary bill: simple majority", 6, "muted"),
  ],
);

export const federalProvisions = fig(
  "Provisions on the Union–state balance need the states: the President's election, executive power, the GST Council, the Supreme Court and High Courts, the Seventh Schedule, the states in Parliament, and Article 368 itself; both Houses pass the bill, then half the states ratify, by simple majority, with no time limit",
  [0.2, 6.3],
  [
    text([5, 6.0], "Union–state balance: the states must agree"),
    box([2.5, 5.1], 4.7, "President's election", 2, "muted", 0.6),
    box([2.5, 4.35], 4.7, "Executive power", 2, "muted", 0.6),
    box([2.5, 3.6], 4.7, "GST Council", 2, "muted", 0.6),
    box([2.5, 2.85], 4.7, "Supreme, High Courts", 3, "muted", 0.6),
    box([2.5, 2.1], 4.7, "Seventh Schedule", 3, "muted", 0.6),
    box([2.5, 1.35], 4.7, "States in Parliament", 4, "muted", 0.6),
    box([2.5, 0.6], 4.7, "Article 368 itself", 4, "muted", 0.6),
    box([7.45, 4.6], 4.8, "Both Houses pass it", 5),
    arrow([7.45, 4.25], [7.45, 3.55], 5),
    box([7.45, 3.2], 4.9, "Half the states ratify", 5, "bad"),
    text([7.45, 2.45], "simple majority", 6),
    text([7.45, 1.9], "no time limit", 6),
  ],
);

export const amendmentBillSteps = fig(
  "An amendment bill: introduced in either House by a minister or a private member; the Lok Sabha and the Rajya Sabha each pass it separately, with no joint sitting; the states ratify if needed; the President must assent under the 24th Amendment and cannot withhold assent or return it",
  [0.05, 6.7],
  [
    box([5, 6.2], 6.2, "Introduced in either House", 1),
    text([5, 5.45], "by a minister or a private member", 2),
    arrow([3.6, 5.15], [2.8, 4.55], 3),
    arrow([6.4, 5.15], [7.2, 4.55], 3),
    box([2.6, 4.2], 4.0, "Lok Sabha passes", 3),
    box([7.4, 4.2], 4.3, "Rajya Sabha passes", 3),
    text([5, 3.3], "separately; no joint sitting", 3),
    arrow([1.4, 3.85], [1.4, 2.75], 4),
    arrow([8.6, 3.85], [8.6, 2.75], 4),
    box([5, 2.4], 8.0, "States ratify, if needed", 4, "muted"),
    arrow([5, 2.05], [5, 1.45], 4),
    box([5, 1.1], 8.8, "President must assent (24th Amendment)", 4, "good"),
    text([5, 0.35], "cannot withhold assent or return it", 5),
  ],
);

export const amendCases = milestones(
  "Cases on amending: 1951, Shankari Prasad, Parliament can amend the rights; 1967, Golak Nath, it cannot; 1973, Kesavananda overrules Golak Nath: any part may be amended, but not the basic structure; 1980, Minerva Mills, no unlimited power to amend",
  [
    { date: "1951", text: "Shankari Prasad: can amend rights", step: 1, tone: "good" },
    { date: "1967", text: "Golak Nath: cannot amend rights", step: 2, tone: "bad" },
    { date: "1973", text: "Kesavananda: Golak Nath overruled", step: 3 },
    { text: "Any part, but not the basic structure", step: 4, tone: "good" },
    { date: "1980", text: "Minerva Mills: no unlimited power", step: 5 },
  ],
);

export const basicStructure = fig(
  "The basic structure in the middle, joined to features the Supreme Court has named: supremacy of the Constitution, federalism, secularism, judicial review, and free and fair elections; an amendment that destroys one is struck down",
  [0.3, 6.0],
  [
    box([5, 5.5], 6.4, "Supremacy of the Constitution", 2),
    seg([5, 5.15], [5, 3.95], 2),
    box([5, 3.6], 3.8, "Basic structure", undefined, "good"),
    box([1.4, 3.6], 2.6, "Federalism", 2),
    seg([2.7, 3.6], [3.1, 3.6], 2),
    box([8.6, 3.6], 2.6, "Secularism", 2),
    seg([6.9, 3.6], [7.3, 3.6], 2),
    box([2.3, 1.6], 3.8, "Judicial review", 3),
    seg([2.6, 1.95], [4.0, 3.25], 3),
    box([7.5, 1.6], 4.6, "Free, fair elections", 4),
    seg([7.3, 1.95], [6.0, 3.25], 4),
    text([5, 0.6], "An amendment destroying one is struck down", 5),
  ],
);

export const whichProcedure = grouped(
  "A table of the three changes: (a) the Union List needs a special majority plus half the states; (b) Article 14 a special majority; (c) the Lok Sabha's quorum a simple majority",
  [
    { head: "(a) Union List", headStep: 1, cells: [{ text: "special + half states", step: 2, tone: "bad" }] },
    { head: "(b) Article 14", cells: [{ text: "special majority", step: 3 }] },
    { head: "(c) Lok Sabha quorum", cells: [{ text: "simple majority", step: 4, tone: "good" }] },
  ],
  { headW: 4.6 },
);

// ==== C08 Landmark amendments ===============================================================================

export const landmarkIdea = fig(
  "An amendment under Article 368, known by its number and year; a pair: the 52nd (1985) and its big change, the anti-defection law; four eras with a landmark each: early, the 1st in 1951; Emergency, the 42nd in 1976; the 1980s and 90s, the 73rd in 1992; after 2000, the 101st in 2016",
  [1.55, 6.15],
  [
    box([5, 5.7], 6.6, "Amendment under Article 368"),
    text([5, 4.95], "known by number and year", 2),
    box([2.3, 4.0], 3.6, "52nd (1985)", 4),
    arrow([4.1, 4.0], [5.2, 4.0], 4),
    box([7.5, 4.0], 4.6, "anti-defection law", 4, "good"),
    box([1.29, 2.6], 2.38, "Early", 5, "muted"),
    box([3.73, 2.6], 2.38, "Emergency", 5, "muted"),
    box([6.17, 2.6], 2.38, "1980s, 90s", 5, "muted"),
    box([8.61, 2.6], 2.38, "After 2000", 5, "muted"),
    text([1.29, 1.9], "1st, 1951", 5),
    text([3.73, 1.9], "42nd, 1976", 5),
    text([6.17, 1.9], "73rd, 1992", 5),
    text([8.61, 1.9], "101st, 2016", 5),
  ],
);

export const amend1951 = grouped(
  "A table: the 1st Amendment (1951) added the Ninth Schedule for land reforms, more limits on speech in Article 19(2), and Article 15(4) for backward classes, leaving the right to property unchanged; the 7th (1956) ended the Part A, B, C and D classes, leaving 14 states and 6 Union Territories",
  [
    { head: "1st (1951)", cells: [{ text: "Ninth Schedule: land reforms", step: 1 }, { text: "Article 19(2): more speech limits", step: 2 }, { text: "Article 15(4): backward classes", step: 3 }, { text: "right to property unchanged", step: 4, tone: "muted" }] },
    { head: "7th (1956)", cells: [{ text: "Part A, B, C, D classes ended", step: 5 }, { text: "14 states, 6 Union Territories", step: 6 }] },
  ],
  { headW: 2.5 },
);

export const amend1971to1976 = grouped(
  "A table: the 24th (1971), the President must assent; the 36th (1975), Sikkim a full state; the 42nd (1976), the mini-Constitution: three words in the Preamble and Part IVA, education and forests to the Concurrent List, and Part XIVA on tribunals",
  [
    { head: "24th (1971)", cells: [{ text: "President must assent", step: 1 }] },
    { head: "36th (1975)", cells: [{ text: "Sikkim a full state", step: 2 }] },
    { head: "42nd (1976)", headTone: "bad", cells: [{ text: "the mini-Constitution", step: 3, tone: "bad" }, { text: "3 words in Preamble; Part IVA", step: 4 }, { text: "education, forests → Concurrent", step: 5 }, { text: "Part XIVA: tribunals", step: 6 }] },
  ],
  { headW: 2.6 },
);

export const amend44 = fig(
  "The 44th Amendment (1978), after the Emergency, undid many of the 42nd's changes but kept the three words; it took Articles 19(1)(f) and 31 out of Part III, so property is now Article 300A in Part XII; Article 352 now says armed rebellion; Articles 20 and 21 can never be suspended",
  [0.35, 6.35],
  [
    box([5, 5.9], 7.6, "44th (1978): after the Emergency", 1),
    text([5, 5.15], "undid many 42nd changes; kept the 3 words", 2),
    box([5, 4.2], 8.6, "Out of Part III: Articles 19(1)(f), 31", 3, "bad"),
    arrow([5, 3.85], [5, 3.25], 4),
    box([5, 2.9], 8.6, "Property: Article 300A, Part XII", 4, "good"),
    box([5, 1.7], 8.6, "Article 352: armed rebellion", 5),
    box([5, 0.8], 8.6, "Articles 20, 21: never suspended", 6, "good"),
  ],
);

export const amend1980s90s = milestones(
  "Amendments of the 1980s and 1990s: 1985, the 52nd, the Tenth Schedule's anti-defection law, under which defectors can be disqualified; 1988, the 61st, voting age from 21 to 18; 1991, the 69th, the National Capital Territory; 1992, the 73rd and 74th, panchayats and municipalities",
  [
    { date: "1985", text: "52nd: Tenth Schedule, anti-defection", step: 1 },
    { text: "defectors can be disqualified", step: 2, tone: "bad" },
    { date: "1988", text: "61st: voting age 21 to 18", step: 3 },
    { date: "1991", text: "69th: National Capital Territory", step: 4 },
    { date: "1992", text: "73rd, 74th: panchayats, municipalities", step: 5 },
  ],
  { dateW: 1.2 },
);

export const amend2002 = grouped(
  "A table: the 86th (2002), Article 21A, education for children of 6 to 14, and Article 45 for those below 6 with duty (k); the 91st (2003), the Union ministry capped at 15% of the Lok Sabha, a state's at 15% but at least 12, and the split exception dropped",
  [
    { head: "86th (2002)", cells: [{ text: "Article 21A: education, 6 to 14", step: 1, tone: "good" }, { text: "Article 45: below 6; duty (k)", step: 2 }] },
    { head: "91st (2003)", cells: [{ text: "Union ministry: 15% of Lok Sabha", step: 3 }, { text: "State: 15%, but at least 12", step: 4 }, { text: "“split” exception dropped", step: 5 }] },
  ],
  { headW: 2.6 },
);

export const amend2016to2019 = grouped(
  "A table: the 101st (2016), the Goods and Services Tax, needed because taxing powers are divided, with Articles 246A and 279A; the 103rd (2019), up to 10% for economically weaker sections, not SC, ST or backward class; the 104th (2019), SC and ST seats for ten more years, and Anglo-Indian nomination ends",
  [
    { head: "101st (2016)", cells: [{ text: "Goods and Services Tax (GST)", step: 1 }, { text: "taxing powers are divided", step: 2 }, { text: "Articles 246A and 279A", step: 3 }] },
    { head: "103rd (2019)", cells: [{ text: "up to 10% for weaker sections", step: 4 }, { text: "not SC, ST or backward class", step: 5 }] },
    { head: "104th (2019)", cells: [{ text: "SC, ST seats: ten more years", step: 6 }, { text: "Anglo-Indian nomination ends", step: 6 }] },
  ],
  { headW: 2.8 },
);

export const whichAmendment = grouped(
  "A table matching each change to its amendment: the 73rd (1992), panchayats get Part IX; the 69th (1991), the National Capital Territory; the 104th (2019), Anglo-Indian nomination ends; the 36th (1975), Sikkim a full state",
  [
    { head: "73rd (1992)", cells: [{ text: "Panchayats get Part IX", step: 1 }] },
    { head: "69th (1991)", cells: [{ text: "National Capital Territory", step: 2 }] },
    { head: "104th (2019)", cells: [{ text: "Anglo-Indian nomination ends", step: 3 }] },
    { head: "36th (1975)", cells: [{ text: "Sikkim a full state", step: 4 }] },
  ],
  { headW: 2.85 },
);
