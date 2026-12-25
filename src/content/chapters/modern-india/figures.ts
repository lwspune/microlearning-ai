import { geo, indiaFigure } from "../../../figures/maps/india.ts";
import { timeline } from "../../../figures/timeline.ts";
import type { Figure, FigureElement, Pt } from "../../types.ts";

/**
 * Figures for Modern India: maps with every place at its real longitude and latitude (geo), dated ladders of events,
 * flowcharts and comparison tables. Facts come from the lesson text only; steps match the points of the slide each
 * figure sits on.
 */

type Tone = FigureElement["tone"];
type At = FigureElement["labelAt"];
const r = (v: number) => Math.round(v * 1000) / 1000;
const st = (step?: number, tone?: Tone) => ({ ...(step ? { step } : {}), ...(tone ? { tone } : {}) });

// ---- Map pieces --------------------------------------------------------------------------------------------

const place = (lon: number, lat: number, label: string, labelAt: At = "ne", step?: number, tone?: Tone): FigureElement => ({
  kind: "point",
  at: geo(lon, lat),
  label,
  labelAt,
  ...st(step, tone),
});
const region = (lon: number, lat: number, label: string, step?: number): FigureElement => ({ kind: "label", at: geo(lon, lat), label, labelAt: "n", tone: "muted", ...st(step) });
const move = (from: [number, number], to: [number, number], step?: number, tone: Tone = "bad"): FigureElement => ({ kind: "vector", from: geo(...from), to: geo(...to), tone, ...st(step) });

const CALCUTTA = [88.36, 22.57] as const;
const BOMBAY = [72.88, 19.08] as const;
const MADRAS = [80.27, 13.08] as const;
const DELHI = [77.21, 28.61] as const;

// ---- Diagram pieces ----------------------------------------------------------------------------------------

/** A box's width in units of a 10-wide view: 8.5 px a character, plus padding (1 unit = 40 px). */
const W = (s: string) => Math.ceil((s.length * 8.5 + 20) / 4) / 10;
const box = (at: Pt, label: string, step?: number, tone?: Tone, w = W(label), h = 0.75): FigureElement => ({ kind: "box", at, w, h, label, ...st(step, tone) });
const note = (at: Pt, label: string, labelAt: At = "s", step?: number, tone: Tone = "muted"): FigureElement => ({ kind: "label", at, label, labelAt, tone, ...st(step) });
const text = (at: Pt, label: string, labelAt: At, step?: number, tone?: Tone): FigureElement => ({ kind: "label", at, label, labelAt, ...st(step, tone) });
const arrow = (from: Pt, to: Pt, step?: number, tone: Tone = "muted"): FigureElement => ({ kind: "vector", from, to, tone, ...st(step) });
const diagram = (alt: string, y: [number, number], elements: FigureElement[]): Figure => ({ alt, axes: "none", view: { x: [0, 10], y }, elements });

type Row = { when: string; what: string; step?: number; tone?: Tone };
const ROW = 0.8;

/** Dated events in order down a line, the date to the left and the event to the right (not to scale). */
function ladder(alt: string, rows: Row[]): Figure {
  const height = rows.length * ROW + 0.2;
  const y = (i: number) => r(height - 0.1 - (i + 0.5) * ROW);
  const elements: FigureElement[] = [{ kind: "segment", from: [3, y(0)], to: [3, y(rows.length - 1)], tone: "muted" }];
  rows.forEach((row, i) => {
    elements.push(
      { kind: "point", at: [3, y(i)], ...st(row.step, row.tone) },
      { kind: "label", at: [2.8, y(i)], label: row.when, labelAt: "w", tone: "muted", ...st(row.step) },
      { kind: "label", at: [3.15, y(i)], label: row.what, labelAt: "e", ...st(row.step, row.tone) },
    );
  });
  return diagram(alt, [0, r(height)], elements);
}

type Item = { label: string; step?: number; tone?: Tone };

/**
 * Boxes down the middle, each joined to the next by an arrow (or stacked without arrows). `head` is a muted box on
 * top with no arrow; `notes[i]` is a short note beside the arrow into item i.
 */
function chain(alt: string, items: Item[], opts: { head?: Item; notes?: Record<number, Item>; arrows?: boolean } = {}): Figure {
  const all = opts.head ? [{ ...opts.head, tone: opts.head.tone ?? "muted" }, ...items] : items;
  const h = 0.75;
  const gap = opts.notes ? 0.65 : opts.arrows === false ? 0.2 : 0.5;
  const w = Math.max(...all.map((x) => W(x.label)));
  const height = all.length * (h + gap) - gap + 0.3;
  const y = (i: number) => r(height - 0.15 - h / 2 - i * (h + gap));
  const elements: FigureElement[] = all.map((x, i) => box([5, y(i)], x.label, x.step, x.tone, w));
  const first = opts.head ? 1 : 0;
  if (opts.arrows !== false) {
    items.forEach((x, k) => {
      const i = first + k;
      if (k === 0) return;
      elements.push(arrow([5, r(y(i - 1) - h / 2 - 0.04)], [5, r(y(i) + h / 2 + 0.04)], x.step));
      const n = opts.notes?.[k];
      if (n) elements.push(note([5.2, r(y(i) + h / 2 + gap / 2)], n.label, "e", n.step ?? x.step, n.tone ?? "muted"));
    });
  }
  return diagram(alt, [0, r(height)], elements);
}

type Cell = string | Item;
type Col = { head: string; cells: Cell[]; step?: number; w?: number };

/** A table of boxes: a muted header row (and an optional title across the top), then one box per cell. */
function table(alt: string, cols: Col[], opts: { title?: Item; rowSteps?: (number | undefined)[] } = {}): Figure {
  const gap = 0.1;
  const n = cols.length;
  const widths = cols.map((c) => c.w ?? (10 - gap * (n + 1)) / n);
  let x = (10 - widths.reduce((a, b) => a + b, 0) - gap * (n - 1)) / 2;
  const xs = widths.map((w) => {
    const c = x + w / 2;
    x += w + gap;
    return r(c);
  });
  const H = 0.7;
  const P = 0.85;
  const lines = Math.max(...cols.map((c) => c.cells.length)) + 1 + (opts.title ? 1 : 0);
  const height = lines * P + 0.15;
  const y = (i: number) => r(height - 0.1 - H / 2 - i * P);
  const elements: FigureElement[] = [];
  let line = 0;
  if (opts.title) elements.push(box([5, y(line++)], opts.title.label, opts.title.step, opts.title.tone ?? "muted", 9.8, H));
  const head = line++;
  cols.forEach((c, j) => {
    elements.push(box([xs[j], y(head)], c.head, c.step, "muted", r(widths[j]), H));
    c.cells.forEach((cell, i) => {
      const it = typeof cell === "string" ? { label: cell } : cell;
      elements.push(box([xs[j], y(line + i)], it.label, it.step ?? opts.rowSteps?.[i] ?? c.step, it.tone, r(widths[j]), H));
    });
  });
  return diagram(alt, [0, r(height)], elements);
}

// =============================================================================================================
// C01 European traders
// =============================================================================================================

/** The idea slide's words: charter, monopoly, farman, factory, and the goods they were all for. */
export const tradeTerms: Figure = diagram(
  "A diagram: a European ruler gives a company a charter and an Indian ruler gives it a farman; the company, holding a monopoly that shuts out rivals, runs a factory, a trading post, for pepper, spices and fine cloth",
  [0, 6],
  [
    note([5, 0.95], "pepper, spices, fine cloth", "s", 1, "accent"),
    box([5, 1.35], "Factory: trading post", 2),
    box([2.2, 5.3], "European ruler", 3),
    arrow([2.6, 4.9], [4.3, 3.72], 3),
    note([3.2, 4.4], "charter", "w", 3),
    box([5, 3.3], "Company", 3),
    arrow([5, 2.32], [5, 1.78], 3),
    note([5, 2.92], "monopoly: rivals shut out", "s", 4),
    box([7.8, 5.3], "Indian ruler", 5),
    arrow([7.4, 4.9], [5.7, 3.72], 5),
    note([6.8, 4.4], "farman", "e", 5),
  ],
);

export const portugueseRoute: Figure = indiaFigure(
  "A map of south-west India: an arrow across the sea from the west to Calicut on the Malabar coast, reached in 1498, the direct sea route from Europe, and Goa, captured in 1510",
  [
    move([68.4, 12.4], [75.3, 11.35], 1, "accent"),
    place(75.78, 11.25, "Calicut, 1498", "e", 1),
    note(geo(69.6, 12.6), "sea route from Europe", "n", 2),
    place(73.83, 15.49, "Goa, 1510", "e", 3),
  ],
  { lon: [68, 82], lat: [8, 22] },
);

export const dutchDanes: Figure = indiaFigure(
  "A map of India's east coast: Dutch Masulipatnam (1605), Pulicat and Nagapatnam, and the Danish settlements Tranquebar on the Tamil coast and Serampore in Bengal",
  [
    place(81.13, 16.19, "Masulipatnam, 1605", "e", 3),
    place(80.32, 13.42, "Pulicat", "e", 3),
    place(79.84, 10.77, "Nagapatnam", "w", 3),
    place(79.86, 11.03, "Tranquebar", "e", 4, "good"),
    place(88.34, 22.75, "Serampore", "w", 4, "good"),
  ],
  { lon: [75, 92], lat: [9, 24.5] },
);

export const englishCompany: Figure = indiaFigure(
  "A map of India with the English Company's first trading places: Masulipatnam on the east coast (1611) and Surat in the west (1613)",
  [place(81.13, 16.19, "Masulipatnam, 1611", "e", 4), place(72.83, 21.17, "Surat, 1613", "e", 4)],
  { lon: [68, 90], lat: [12, 28] },
);

export const englishTowns: Figure = indiaFigure(
  "A map of India with the three English towns: Madras (1639), Bombay (1661) and Calcutta (1690)",
  [place(...MADRAS, "Madras, 1639", "e", 1), place(...BOMBAY, "Bombay, 1661", "e", 2), place(...CALCUTTA, "Calcutta, 1690", "w", 4)],
  { lon: [68, 92], lat: [12, 25] },
);

export const farmanChain: Figure = chain(
  "A flowchart: Farrukhsiyar's farman of 1717 gives duty-free trade in Bengal; dastaks, duty-free passes, follow; they are misused for private trade; Bengal loses revenue; the Nawabs are angered",
  [
    { label: "Farrukhsiyar's farman, 1717" },
    { label: "Duty-free trade in Bengal" },
    { label: "Dastaks: duty-free passes", step: 2 },
    { label: "Misused for private trade", step: 3 },
    { label: "Bengal loses revenue", step: 3, tone: "bad" },
    { label: "The Nawabs are angered", step: 4, tone: "bad" },
  ],
);

export const carnaticWars: Figure = indiaFigure(
  "A map of the Carnatic coast: Madras, taken by the French in the first war; Arcot, seized by Clive in 1751; Wandiwash, where the French were beaten in 1760; and Pondicherry, which fell in 1761",
  [
    region(78.0, 11.6, "Carnatic", 1),
    place(...MADRAS, "Madras", "e", 3, "bad"),
    place(79.32, 12.9, "Arcot, 1751", "w", 4),
    place(79.62, 12.5, "Wandiwash, 1760", "w", 5, "bad"),
    place(79.81, 11.93, "Pondicherry, 1761", "e", 5, "bad"),
  ],
  { lon: [77.5, 81.8], lat: [11.2, 13.8] },
);

export const coromandelSettlements: Figure = indiaFigure(
  "A map of the Coromandel coast: Pulicat (Dutch), Pondicherry (French), Tranquebar (Danes) and Fort St George at Madras (English)",
  [
    place(80.32, 13.42, "Pulicat: Dutch", "e", 1),
    place(79.81, 11.93, "Pondicherry: French", "e", 2),
    place(79.86, 11.03, "Tranquebar: Danes", "e", 3),
    place(...MADRAS, "Fort St George: English", "w", 4),
  ],
  { lon: [77, 82.3], lat: [10.2, 14] },
);

// =============================================================================================================
// C02 British conquest
// =============================================================================================================

export const conquestMap: Figure = indiaFigure(
  "A map of India with the Company's gains: battles at Plassey (1757), Buxar (1764) and Seringapatam (1799); Hyderabad's subsidiary alliance (1798); Satara (1848) and Jhansi (1854) taken by lapse; Punjab annexed (1849) and Awadh annexed (1856)",
  [
    place(88.25, 23.8, "Plassey, 1757", "w", undefined, "bad"),
    place(83.98, 25.56, "Buxar, 1764", "s", undefined, "bad"),
    place(76.69, 12.42, "Seringapatam, 1799", "e", undefined, "bad"),
    place(78.47, 17.38, "Hyderabad, 1798", "e", undefined, "good"),
    place(74.0, 17.68, "Satara, 1848", "s"),
    place(78.57, 25.45, "Jhansi, 1854", "w"),
    place(80.95, 26.85, "Awadh, 1856", "w"),
    region(75.4, 30.6, "Punjab, 1849"),
  ],
  { lon: [68, 92], lat: [10, 33] },
);

const BENGAL = { lon: [80, 92] as [number, number], lat: [21, 28] as [number, number] };

export const plasseyMap: Figure = indiaFigure(
  "A map of Bengal with Calcutta and, to its north, Plassey, where Clive defeated Siraj-ud-daulah on 23 June 1757",
  [place(...CALCUTTA, "Calcutta", "w"), place(88.25, 23.8, "Plassey, 23 June 1757", "w", 1, "bad")],
  BENGAL,
);

export const buxarMap: Figure = indiaFigure(
  "A map of Bengal, Bihar and Awadh: Plassey (1757); an arrow from Bengal to Awadh, where Mir Qasim fled; and Buxar, where the Company won in 1764",
  [
    place(88.25, 23.8, "Plassey, 1757", "w"),
    move([87.9, 25.0], [82.3, 26.7], 3, "muted"),
    region(81.0, 26.9, "Awadh", 4),
    place(83.98, 25.56, "Buxar, 1764", "s", 5, "bad"),
  ],
  BENGAL,
);

export const dualGovernment: Figure = table(
  "A table: the Company made Diwan in 1765; under the dual government the Company took the revenue and civil justice, and the Nawab kept police and criminal justice",
  [
    { head: "Company", cells: ["Revenue", "Civil justice"], step: 4 },
    { head: "Nawab", cells: ["Police", "Criminal justice"], step: 4 },
  ],
  { title: { label: "The Company made Diwan, 1765" } },
);

export const mysoreWars: Figure = timeline(
  "Bars from 1761 to 1799: Haidar Ali's reign from 1761 to 1782, Tipu Sultan's from 1782 to 1799, and the four Anglo-Mysore Wars, 1767 to 1769, 1780 to 1784, 1790 to 1792 and 1799",
  [
    { name: "Haidar Ali", from: 1761, to: 1782 },
    { name: "Tipu Sultan", from: 1782, to: 1799, tone: "good" },
    { name: "Wars", from: 1767, to: 1769, tone: "bad" },
    { name: "Wars", from: 1780, to: 1784, tone: "bad" },
    { name: "Wars", from: 1790, to: 1792, tone: "bad" },
    { name: "Wars", from: 1799, to: 1799.5, tone: "bad" },
  ],
  { ticks: [1761, 1782, 1799] },
);

export const marathaWars: Figure = ladder(
  "Events in order: 1761, defeat at Panipat; 1782, Treaty of Salbai with no victor; 1802, Treaty of Bassein; 1803 to 1805, the second war won Agra and Delhi; 1817 to 1819, the third war crushed the Marathas; 1818, the Peshwa sent to Bithur",
  [
    { when: "1761", what: "Defeat at Panipat", step: 1, tone: "muted" },
    { when: "1782", what: "Treaty of Salbai: no victor", step: 2 },
    { when: "1802", what: "Treaty of Bassein", step: 3 },
    { when: "1803–05", what: "Second war: Agra, Delhi", step: 4 },
    { when: "1817–19", what: "Third war: Marathas crushed", step: 5, tone: "bad" },
    { when: "1818", what: "Peshwa removed to Bithur", step: 6 },
  ],
);

export const subsidiaryTerms: Figure = chain(
  "Boxes listing the terms of Wellesley's subsidiary alliance: a Company force in the state, paid for by the ruler in money or land; no army of his own; a British Resident at his court; if unpaid, the Company takes land; Hyderabad first, in 1798",
  [
    { label: "A Company force in the state", step: 2 },
    { label: "The ruler pays, in money or land", step: 2 },
    { label: "No independent army of his own", step: 3 },
    { label: "A British Resident at his court", step: 4 },
    { label: "Unpaid: the Company takes land", step: 5, tone: "bad" },
    { label: "First: Hyderabad, 1798", step: 6, tone: "good" },
  ],
  { head: { label: "Wellesley's subsidiary alliance" }, arrows: false },
);

export const lapseRule: Figure = chain(
  "A flowchart of the doctrine of lapse under Dalhousie: a ruler dies with no natural son, an adopted son is refused, the kingdom passes to the Company; Satara first in 1848, then Sambalpur, Nagpur and Jhansi in 1854",
  [
    { label: "Dalhousie, 1848–1856", tone: "muted" },
    { label: "Ruler dies, no natural son", step: 2 },
    { label: "Kingdom passes to the Company", step: 2, tone: "bad" },
    { label: "Satara, 1848: the first", step: 4 },
    { label: "Sambalpur, Nagpur, Jhansi", step: 5 },
  ],
  { notes: { 2: { label: "adopted son refused", step: 3 } } },
);

export const takeoverTable: Figure = table(
  "A table: Hyderabad, 1798, by subsidiary alliance; Satara, 1848, by lapse; Jhansi, 1854, by lapse; Punjab, 1849, by conquest",
  [
    { head: "State", cells: ["Hyderabad, 1798", "Satara, 1848", "Jhansi, 1854", "Punjab, 1849"] },
    { head: "How", cells: [{ label: "Subsidiary alliance", tone: "good" }, "Lapse", "Lapse", { label: "Conquest", tone: "bad" }] },
  ],
  { rowSteps: [1, 2, 3, 4] },
);

// =============================================================================================================
// C03 Colonial economy
// =============================================================================================================

export const revenueChain: Figure = diagram(
  "A diagram: ryots, the peasants, pay rent to the zamindar, who pays land revenue to the Company",
  [0, 5.1],
  [
    box([5, 4.6], "The Company", 1),
    arrow([5, 2.98], [5, 4.18], 1, "accent"),
    note([5.25, 3.58], "land revenue", "e", 1, "accent"),
    box([5, 2.6], "Zamindar", 2),
    arrow([5, 0.98], [5, 2.18], 3, "accent"),
    note([5.25, 1.58], "rent", "e", 3, "accent"),
    box([5, 0.6], "Ryots (peasants)", 3),
  ],
);

export const zamindarTrouble: Figure = chain(
  "A flowchart: revenue fixed high when prices were low; ryots cannot pay their rent; zamindars cannot pay the Company; under the sunset law the estate is auctioned; many zamindaris sold after 1793",
  [
    { label: "Revenue fixed high, prices low", step: 1 },
    { label: "Ryots cannot pay their rent", step: 2 },
    { label: "Zamindars cannot pay the Company", step: 2 },
    { label: "Sunset law: estate auctioned", step: 3, tone: "bad" },
    { label: "Many zamindaris sold after 1793", step: 4, tone: "bad" },
  ],
);

export const settlementTable: Figure = table(
  "A table of three land settlements: Permanent (Bengal, 1793, Cornwallis, the zamindar pays, never raised); Ryotwari (Madras, Read and Munro, each ryot pays, revised); Mahalwari (North-Western Provinces, Holt Mackenzie, the village pays, revised)",
  [
    { head: "Permanent", cells: ["Bengal, 1793", "Cornwallis", "Zamindar pays", "Never raised"] },
    { head: "Ryotwari", cells: ["Madras", "Read, Munro", "Each ryot pays", "Revised"] },
    {
      head: "Mahalwari",
      step: 1,
      cells: [
        { label: "N-W Provinces", step: 1 },
        { label: "Holt Mackenzie", step: 1 },
        { label: "Village pays", step: 3, tone: "good" },
        { label: "Revised", step: 5 },
      ],
    },
  ],
);

export const indigoTable: Figure = table(
  "A table of indigo, a blue dye for Britain: under nij cultivation the planter used his own land and hired labour; under ryoti cultivation the ryot signed a contract, took a cash advance and had to grow indigo",
  [
    { head: "Nij", step: 2, cells: ["Planter's own land", "Hired labour"] },
    { head: "Ryoti", step: 3, cells: ["Ryot signs a contract", "Takes a cash advance", { label: "Must grow indigo", tone: "bad" }] },
  ],
  { title: { label: "Indigo: a blue dye for Britain" } },
);

export const cottonChain: Figure = chain(
  "A flowchart: the American Civil War of 1861 to 1865; ryots borrow to grow more cotton; the war ends, exports fall and credit is cut; the revenue demand is raised; in May 1875 ryots attack the sahukars",
  [
    { label: "American Civil War, 1861–65", step: 1 },
    { label: "Ryots borrow to grow more cotton", step: 2 },
    { label: "War ends: exports fall, credit cut", step: 3, tone: "bad" },
    { label: "Revenue demand raised", step: 4, tone: "bad" },
    { label: "May 1875: ryots attack sahukars", step: 5 },
  ],
);

export const clothTrade: Figure = diagram(
  "A diagram of trade between India and Britain: in the 1700s fine cloth such as muslin went from India; by the 1830s cheap mill cloth came from Britain; India came to send raw cotton and indigo",
  [0, 3.7],
  [
    box([1.1, 1.8], "India", undefined, undefined, 1.8, 3.2),
    box([8.9, 1.8], "Britain", undefined, undefined, 1.8, 3.2),
    arrow([2.1, 2.9], [7.9, 2.9], 1, "good"),
    note([5, 2.9], "1700s: fine cloth, muslin", "n", 1, "good"),
    arrow([7.9, 1.7], [2.1, 1.7], 3, "bad"),
    note([5, 1.7], "1830s: cheap mill cloth", "n", 3, "bad"),
    arrow([2.1, 0.6], [7.9, 0.6], 5, "accent"),
    note([5, 0.6], "raw cotton, indigo", "n", 5, "accent"),
  ],
);

export const drainDiagram: Figure = diagram(
  "A diagram of the drain of wealth: an arrow from India to Britain with no equal return, made up of salaries and pensions, interest on loans, profits and the Home Charges",
  [-0.5, 4.3],
  [
    box([1.1, 1.75], "India", undefined, undefined, 1.8, 4.3),
    box([8.9, 1.75], "Britain", undefined, undefined, 1.8, 4.3),
    arrow([2.1, 3.5], [7.9, 3.5], 3, "bad"),
    note([5, 3.5], "the drain: no equal return", "n", 3, "bad"),
    box([5, 2.55], "Salaries and pensions", 4, undefined, 5.2, 0.6),
    box([5, 1.7], "Interest on loans", 4, undefined, 5.2, 0.6),
    box([5, 0.85], "Profits", 4, undefined, 5.2, 0.6),
    box([5, 0], "Home Charges", 4, "bad", 5.2, 0.6),
  ],
);

export const santhalChain: Figure = chain(
  "A flowchart: the Paharias live in the Rajmahal hills; the Santhals settle the lower hills; in 1832 the Damin-i-Koh is marked out; taxes and moneylenders drive them into debt; the hul of 1855 to 1856; the Santhal Pargana is created",
  [
    { label: "Santhals settle the lower hills", step: 2 },
    { label: "1832: Damin-i-Koh marked out", step: 3 },
    { label: "Taxes and moneylenders: debt", step: 4, tone: "bad" },
    { label: "1855–56: the hul", step: 5, tone: "bad" },
    { label: "Santhal Pargana created", step: 6 },
  ],
  { head: { label: "Rajmahal hills: the Paharias", step: 1 } },
);

export const risingsAgainst: Figure = diagram(
  "Three risings and whom each was against: the Blue Rebellion of 1859 against indigo planters; the Santhal hul of 1855 to 1856 against zamindars, moneylenders and the state; the Deccan riots of 1875 against sahukars, the moneylenders",
  [0.2, 4.7],
  [
    text([0.2, 4.3], "(a) Blue Rebellion, 1859", "e"),
    box([5, 3.65], "Indigo planters", 1, "bad"),
    text([0.2, 2.85], "(b) Santhal hul, 1855–56", "e"),
    box([2.05, 2.2], "Zamindars", 2, "bad", 2.4),
    box([5.0, 2.2], "Moneylenders", 2, "bad", 3.1),
    box([7.95, 2.2], "The state", 2, "bad", 2.4),
    text([0.2, 1.4], "(c) Deccan riots, 1875", "e"),
    box([5, 0.75], "Sahukars (moneylenders)", 3, "bad"),
  ],
);

// =============================================================================================================
// C04 Company Acts
// =============================================================================================================

export const companyActs: Figure = ladder(
  "Parliament's Acts in order: 1773 Regulating Act; 1784 Pitt's India Act; 1813 Charter Act, monopoly ends; 1833 Charter Act, trade ends; 1853 the last Charter Act; 1858 the Crown takes over",
  [
    { when: "1773", what: "Regulating Act" },
    { when: "1784", what: "Pitt's India Act" },
    { when: "1813", what: "Charter Act: monopoly ends" },
    { when: "1833", what: "Charter Act: trade ends" },
    { when: "1853", what: "Charter Act: the last" },
    { when: "1858", what: "The Crown takes over", tone: "good" },
  ],
);

export const regulatingAct: Figure = diagram(
  "A chart of the Regulating Act of 1773: the Governor-General of Bengal, Warren Hastings the first, with a council of four; the governors of Bombay and Madras below him, subordinate",
  [0.9, 5.8],
  [
    box([5, 5.3], "Regulating Act, 1773", undefined, "muted"),
    box([5, 4.1], "Governor-General of Bengal", 3),
    note([5, 3.7], "with a council of four", "s", 4),
    note([5, 2.75], "subordinate", "s", 5),
    arrow([3.8, 3.1], [2.6, 1.95], 5),
    arrow([6.2, 3.1], [7.4, 1.95], 5),
    box([2.4, 1.55], "Governor of Bombay", 5),
    box([7.6, 1.55], "Governor of Madras", 5),
  ],
);

export const pittsAct: Figure = diagram(
  "A chart of Pitt's India Act of 1784: the Board of Control for political affairs and the Court of Directors for trade, the double government",
  [0.3, 4.4],
  [
    box([5, 3.9], "Pitt's India Act, 1784", undefined, "muted"),
    arrow([3.9, 3.5], [2.8, 2.75], 2),
    box([2.5, 2.35], "Board of Control", 2),
    note([2.5, 1.95], "political affairs", "s", 2),
    arrow([6.1, 3.5], [7.2, 2.75], 3),
    box([7.5, 2.35], "Court of Directors", 3),
    note([7.5, 1.95], "trade", "s", 3),
    box([5, 0.85], "Double government", 4, "good"),
  ],
);

export const threeTitles: Figure = chain(
  "A chain of titles: the Governor of Bengal became Governor-General of Bengal in 1773 (Hastings), Governor-General of India in 1833 (Bentinck), and also Viceroy in 1858 (Canning)",
  [
    { label: "Governor of Bengal", tone: "muted" },
    { label: "Governor-General of Bengal", step: 1 },
    { label: "Governor-General of India", step: 2 },
    { label: "Governor-General and Viceroy", step: 3, tone: "good" },
  ],
  { notes: { 1: { label: "1773: Hastings" }, 2: { label: "1833: Bentinck" }, 3: { label: "1858: Canning" } } },
);

export const crownTakeover: Figure = diagram(
  "A chart of the Government of India Act 1858: the Board of Control and Court of Directors abolished; the Crown, then the Secretary of State for India, advised by the 15-member Council of India; then the Viceroy, Canning the first",
  [0.75, 4.6],
  [
    box([2.6, 4.1], "The Crown"),
    box([7.3, 4.1], "Board, Court abolished", 2, "bad"),
    arrow([2.6, 3.68], [2.6, 3.12], 3),
    box([2.6, 2.7], "Secretary of State", 3),
    { kind: "segment", from: [4.8, 2.7], to: [5.1, 2.7], tone: "muted", step: 4 },
    box([7.5, 2.7], "Council of India: 15", 4),
    arrow([2.6, 2.28], [2.6, 1.72], 5),
    box([2.6, 1.3], "Viceroy (Canning)", 5, "good"),
  ],
);

export const companyActsOrder: Figure = ladder(
  "The worked order: 1774 Supreme Court at Calcutta; 1833 Governor-General of India; 1853 six legislative councillors; 1858 title of Viceroy",
  [
    { when: "1774", what: "Supreme Court at Calcutta", step: 1 },
    { when: "1833", what: "Governor-General of India", step: 2 },
    { when: "1853", what: "Six legislative councillors", step: 3 },
    { when: "1858", what: "Title of Viceroy", step: 4 },
  ],
);

// =============================================================================================================
// C05 Crown Acts
// =============================================================================================================

export const viceroyCouncils: Figure = chain(
  "A chart: the Secretary of State in London; the Viceroy; his executive council; with extra members it meets as the legislative council",
  [
    { label: "Secretary of State, London", step: 1 },
    { label: "Viceroy", step: 1 },
    { label: "Executive council", step: 2 },
    { label: "Legislative council", step: 3 },
  ],
  { notes: { 3: { label: "with extra members", step: 3 } } },
);

export const separateElectorate: Figure = diagram(
  "A diagram of a separate electorate under the 1909 Act: Muslim voters alone fill the Muslim seats; other voters fill the other seats",
  [0.25, 4.1],
  [
    box([5, 3.6], "Indian Councils Act 1909", undefined, "muted"),
    box([2.6, 2.3], "Muslim voters", 5, "good"),
    arrow([2.6, 1.88], [2.6, 1.22], 5, "good"),
    box([2.6, 0.8], "Muslim seats", 5, "good"),
    box([7.4, 2.3], "Other voters", 5),
    arrow([7.4, 1.88], [7.4, 1.22], 5),
    box([7.4, 0.8], "Other seats", 5),
  ],
);

export const dyarchyTree: Figure = diagram(
  "A tree of the 1919 Act: subjects divided into central and provincial; provincial subjects divided again into transferred and reserved, the double rule called dyarchy",
  [0.2, 4.9],
  [
    box([5, 4.4], "Government of India Act 1919", undefined, "muted"),
    arrow([3.6, 4.0], [2.6, 3.3], 4),
    arrow([6.4, 4.0], [7.4, 3.3], 4),
    box([2.5, 2.9], "Central", 4),
    box([7.5, 2.9], "Provincial", 4),
    arrow([7.1, 2.5], [5.9, 1.8], 5),
    arrow([7.9, 2.5], [8.4, 1.8], 5),
    box([5.6, 1.4], "Transferred", 5, "good"),
    box([8.5, 1.4], "Reserved", 5, "bad"),
    note([7.05, 0.85], "dyarchy: double rule", "s", 6, "accent"),
  ],
);

export const dyarchyTable: Figure = table(
  "A table of dyarchy: transferred subjects such as education and health went to ministers who answered to the legislature; reserved subjects such as police and land revenue stayed with the Governor and his council, who did not answer to it; finance was reserved",
  [
    { head: "Transferred", step: 1, cells: ["Ministers", "Answer to legislature", "Education, health"] },
    {
      head: "Reserved",
      step: 2,
      cells: ["Governor and council", { label: "Do not answer to it", step: 3 }, "Police, land revenue", { label: "Finance", step: 4, tone: "bad" }],
    },
  ],
);

export const threeLists: Figure = diagram(
  "A chart of the 1935 Act: powers in three lists, federal, provincial and concurrent (shared by both); residuary powers to the Governor-General",
  [0.3, 4.0],
  [
    box([5, 3.55], "Government of India Act 1935", undefined, "muted"),
    arrow([3.5, 3.15], [2.2, 2.71], 3),
    arrow([5, 3.15], [5, 2.71], 3),
    arrow([6.5, 3.15], [7.8, 2.71], 3),
    box([1.75, 2.3], "Federal", 3, undefined, 3.0),
    box([5, 2.3], "Provincial", 3, undefined, 3.0),
    box([8.25, 2.3], "Concurrent", 3, undefined, 3.0),
    note([8.25, 1.85], "shared by both", "s", 3),
    box([5, 0.8], "Residuary: Governor-General", 4, "bad"),
  ],
);

export const twoDominions1947: Figure = diagram(
  "A chart: British India becomes two dominions, India and Pakistan, from 15 August 1947",
  [0.3, 3.7],
  [
    box([5, 3.2], "British India", undefined, "muted"),
    arrow([4.2, 2.8], [3.0, 2.0], 2),
    arrow([5.8, 2.8], [7.0, 2.0], 2),
    box([2.6, 1.6], "Dominion of India", 2, "good"),
    box([7.4, 1.6], "Dominion of Pakistan", 2, "good"),
    note([5, 0.9], "from 15 August 1947", "s", 2),
  ],
);

export const sixActs: Figure = ladder(
  "Six Acts in order: 1861 Indians nominated to the council; 1892 indirect election; 1909 separate electorates; 1919 dyarchy and a two-house legislature; 1935 provincial autonomy; 1947 two dominions from 15 August",
  [
    { when: "1861", what: "Indians nominated to council", step: 1 },
    { when: "1892", what: "Indirect election", step: 2 },
    { when: "1909", what: "Separate electorates", step: 3 },
    { when: "1919", what: "Dyarchy; two-house legislature", step: 4 },
    { when: "1935", what: "Provincial autonomy", step: 5 },
    { when: "1947", what: "Two dominions, 15 August", step: 6, tone: "good" },
  ],
);

export const crownActsOrder: Figure = ladder(
  "The worked order: 1861 Indians first nominated; 1892 indirect election; 1919 dyarchy in the provinces; 1937 the Federal Court begins work",
  [
    { when: "1861", what: "Indians first nominated", step: 1 },
    { when: "1892", what: "Indirect election", step: 2 },
    { when: "1919", what: "Dyarchy in the provinces", step: 3 },
    { when: "1937", what: "Federal Court begins work", step: 4 },
  ],
);

// =============================================================================================================
// C06 Revolt of 1857
// =============================================================================================================

export const revoltMap: Figure = indiaFigure(
  "A map of north India in 1857: the rising at Meerut and Delhi in May, then centres of revolt at Bareilly, Kanpur, Lucknow, Jhansi and Jagdishpur",
  [
    place(77.71, 28.98, "Meerut", "n", 2, "bad"),
    place(...DELHI, "Delhi", "w", 2, "bad"),
    place(79.43, 28.37, "Bareilly", "e", 3),
    place(80.33, 26.45, "Kanpur", "s", 3),
    place(80.95, 26.85, "Lucknow", "e", 3),
    place(78.57, 25.45, "Jhansi", "sw", 3),
    place(84.42, 25.47, "Jagdishpur", "s", 3),
  ],
  { lon: [75, 89], lat: [22, 30.5] },
);

const cause = (y: number, label: string, step: number): FigureElement[] => [
  box([2.7, y], label, step, undefined, 5.0),
  arrow([5.25, y], [6.5, r(2.2 + (y - 2.2) * 0.25)], Math.max(step, 5)),
];

export const angerCauses: Figure = diagram(
  "A diagram of causes: Jhansi taken by lapse, Awadh annexed in 1856, taluqdars losing land, peasants in debt, and the sepoys' pay and overseas service, all feeding the sepoys' anger",
  [-0.1, 4.5],
  [
    ...cause(4.0, "Lapse: Jhansi taken", 1),
    ...cause(3.1, "Awadh annexed, 1856", 2),
    ...cause(2.2, "Taluqdars lose land", 3),
    ...cause(1.3, "Peasants in debt", 4),
    ...cause(0.4, "Pay, overseas service", 6),
    box([8.2, 2.2], "Sepoys' anger", 5, "bad", 3.3),
  ],
);

export const cartridgeChain: Figure = chain(
  "A flowchart: after the General Service Enlistment Act of 1856, the new Enfield rifle's cartridges had to be bitten open; rumour said they were greased with cow and pig fat; Hindu and Muslim sepoys were offended",
  [
    { label: "New Enfield rifle: bite the cartridge", step: 2 },
    { label: "Rumour: greased with cow and pig fat", step: 3, tone: "bad" },
    { label: "Hindu and Muslim sepoys offended", step: 4, tone: "bad" },
  ],
  { head: { label: "General Service Enlistment Act, 1856" } },
);

export const outbreakLadder: Figure = ladder(
  "Events in 1857: 29 March, Mangal Pandey at Barrackpore; 9 May, 85 sepoys jailed at Meerut; 10 May, the Meerut sepoys rise and free them, then set out for Delhi",
  [
    { when: "29 Mar 1857", what: "Barrackpore: Mangal Pandey", step: 1 },
    { when: "9 May", what: "Meerut: 85 sepoys jailed", step: 2 },
    { when: "10 May", what: "Meerut sepoys rise, free them", step: 3, tone: "bad" },
    { when: "10 May", what: "They set out for Delhi", step: 4, tone: "bad" },
  ],
);

export const leadersWest: Figure = table(
  "A table of leaders and their places: Kanpur, Nana Saheb; Lucknow, Begum Hazrat Mahal; Jhansi, Rani Lakshmibai",
  [
    { head: "Place", cells: ["Kanpur", "Lucknow", "Jhansi"] },
    { head: "Leader", cells: ["Nana Saheb", "Begum Hazrat Mahal", "Rani Lakshmibai"] },
  ],
  { rowSteps: [1, 4, 5] },
);

export const leadersEast: Figure = table(
  "A table of places and leaders: Jagdishpur in Bihar, Kunwar Singh; Faizabad, Ahmadullah Shah; Chinhat, a British defeat in 1857; Bareilly, Khan Bahadur Khan",
  [
    { head: "Place", cells: ["Jagdishpur, Bihar", "Faizabad", "Chinhat", "Bareilly"] },
    { head: "Leader or event", cells: ["Kunwar Singh", "Ahmadullah Shah", { label: "British defeat, 1857", tone: "bad" }, "Khan Bahadur Khan"] },
  ],
  { rowSteps: [1, 2, 3, 4] },
);

export const causesSort: Figure = table(
  "A table sorting the worked example: long-term causes, (a) Awadh annexed, (c) the taluqdars' losses, (d) the Enlistment Act; the immediate spark, (b) the cartridge rumour",
  [
    { head: "Long-term causes", cells: [{ label: "(a) Awadh annexed", step: 1 }, { label: "(c) Taluqdars' losses", step: 2 }, { label: "(d) Enlistment Act", step: 3 }] },
    { head: "Immediate spark", cells: [{ label: "(b) Cartridge rumour", step: 4, tone: "bad" }] },
  ],
);

// =============================================================================================================
// C07 Social reform
// =============================================================================================================

export const customsReform: Figure = table(
  "A table: customs that bore hard on women and 'lower' castes, sati, child marriage, no widow remarriage and untouchability; and how reformers worked, through print, persuasion, new societies and laws",
  [
    { head: "Customs", cells: [{ label: "Sati", step: 2, tone: "bad" }, { label: "Child marriage", step: 3, tone: "bad" }, { label: "No widow remarriage", step: 3, tone: "bad" }, { label: "Untouchability", step: 4, tone: "bad" }] },
    { head: "Reform by", cells: [{ label: "Print: books, papers", step: 5 }, { label: "Persuasion", step: 6 }, { label: "New societies", step: 6 }, { label: "Laws", step: 6 }] },
  ],
);

export const brahmoLineage: Figure = chain(
  "A chain: Rammohun Roy's Brahmo Sabha of 1828; Debendranath Tagore leads it from the 1840s; Keshub Chandra Sen joins; Keshub breaks away to found the Brahmo Samaj of India in 1866",
  [
    { label: "Brahmo Sabha: Rammohun Roy, 1828", tone: "muted" },
    { label: "Debendranath Tagore leads it", step: 3 },
    { label: "Keshub Chandra Sen joins", step: 4 },
    { label: "Brahmo Samaj of India, 1866", step: 5, tone: "bad" },
  ],
  { notes: { 1: { label: "1840s", step: 3 }, 3: { label: "breaks away", step: 5 } } },
);

export const casteMap: Figure = indiaFigure(
  "A map of south and west India: Sree Narayana Guru in Kerala, Periyar in the Tamil region, and Jyotirao Phule at Pune in Maharashtra",
  [text(geo(75.75, 8.7), "Narayana Guru: Kerala", "w", 1, "muted"), region(78.5, 10.3, "Periyar", 3), place(73.86, 18.52, "Phule, Pune", "e", 4)],
  { lon: [70, 84], lat: [7.5, 19.5] },
);

export const orientAnglicist: Figure = table(
  "A table: Orientalists wanted classical learning, as at William Jones's Asiatic Society (1784) and the Calcutta madrasa (1781); Anglicists wanted English education, as in Macaulay's Minute (1835) and the English Education Act",
  [
    { head: "Orientalists", step: 1, cells: ["Classical learning", { label: "William Jones, 1784", step: 2 }, { label: "Madrasa, 1781", step: 3 }] },
    { head: "Anglicists", step: 4, cells: ["English education", { label: "Macaulay, 1835", step: 5 }, { label: "English Education Act", step: 6 }] },
  ],
);

export const woodsDespatch: Figure = diagram(
  "A graded system from Wood's Despatch of 1854: vernacular primary schools at the base, colleges above, and the universities of 1857 at the top",
  [0.2, 3.9],
  [
    note([5, 3.85], "Wood's Despatch, 1854", "s", undefined, undefined),
    box([5, 2.75], "Universities, 1857", 5, "good", 4.6),
    box([5, 1.85], "Colleges", 3, undefined, 5.6),
    box([5, 0.95], "Vernacular primary schools", 3, undefined, 6.8),
  ],
);

export const reformerCauses: Figure = table(
  "A table: Rammohun Roy, ending sati (1829); Vidyasagar, widow remarriage; Jyotirao Phule, caste equality (1873)",
  [
    { head: "Reformer", cells: ["Rammohun Roy", "Vidyasagar", "Jyotirao Phule"] },
    { head: "Cause", cells: [{ label: "Ending sati, 1829", step: 1 }, { label: "Widow remarriage", step: 2 }, { label: "Caste equality, 1873", step: 3 }] },
  ],
);

// =============================================================================================================
// C08 Religious reform
// =============================================================================================================

export const reformCentres: Figure = indiaFigure(
  "A map of India with where reform bodies were based: the Arya Samaj at Bombay, Amritsar, Deoband, Aligarh, Belur Math, and the Theosophists at Adyar",
  [
    place(...BOMBAY, "Bombay: Arya Samaj", "e"),
    place(74.87, 31.63, "Amritsar", "se"),
    place(77.68, 29.69, "Deoband", "e"),
    place(78.08, 27.88, "Aligarh", "s"),
    place(88.35, 22.63, "Belur Math", "w"),
    place(80.26, 13.01, "Adyar: Theosophists", "e"),
  ],
  { lon: [68, 92], lat: [8, 34] },
);

export const missionChain: Figure = chain(
  "A chain: Ramakrishna dies in 1886; Vivekananda founds the Ramakrishna Mission in 1897; its headquarters at Belur Math; service through schools, hospitals and relief",
  [
    { label: "Ramakrishna dies, 1886", step: 1, tone: "muted" },
    { label: "Vivekananda founds the Mission, 1897", step: 2 },
    { label: "Headquarters: Belur Math", step: 3 },
    { label: "Service: schools, hospitals, relief", step: 4, tone: "good" },
  ],
);

export const theosophyLadder: Figure = ladder(
  "Events in order: 1875 the Theosophical Society founded in New York; 1879 its founders come to India; 1882 headquarters at Adyar; 1889 Annie Besant joins; 1898 the Central Hindu College at Benares; 1907 Besant becomes president",
  [
    { when: "1875", what: "Founded in New York", step: 1 },
    { when: "1879", what: "Founders come to India", step: 2 },
    { when: "1882", what: "Headquarters at Adyar", step: 2 },
    { when: "1889", what: "Annie Besant joins", step: 4 },
    { when: "1898", what: "Central Hindu College, Benares", step: 6 },
    { when: "1907", what: "Besant becomes president", step: 5 },
  ],
);

export const aligarhDeoband: Figure = table(
  "A table: Aligarh (1875), founded by Sayyid Ahmad Khan for modern learning; Deoband (1866 to 1867), founded by Muslim scholars for traditional learning",
  [
    { head: "Aligarh, 1875", cells: ["Sayyid Ahmad Khan", "Modern learning"] },
    { head: "Deoband, 1866–67", step: 1, cells: ["Muslim scholars", { label: "Traditional learning", step: 2 }] },
  ],
);

export const reformerClues: Figure = table(
  "A table of the worked clues: the Satyarth Prakash, Dayananda Saraswati; the Dakshineswar priest, Ramakrishna; the Theosophist of 1889, Annie Besant; science books in Urdu, Sayyid Ahmad Khan",
  [
    { head: "Clue", cells: ["Satyarth Prakash", "Dakshineswar priest", "Theosophist, 1889", "Science books in Urdu"] },
    { head: "Reformer", cells: [{ label: "Dayananda Saraswati", step: 1 }, { label: "Ramakrishna", step: 2 }, { label: "Annie Besant", step: 3 }, { label: "Sayyid Ahmad Khan", step: 4 }] },
  ],
);

// =============================================================================================================
// C09 Early Congress
// =============================================================================================================

export const congressRoots: Figure = chain(
  "A flowchart: English-educated Indians; associations; harsh laws and racial insults; the Indian National Congress, founded in December 1885; the Moderates, working by petitions and debate",
  [
    { label: "English-educated Indians", step: 1 },
    { label: "Associations", step: 2 },
    { label: "Harsh laws, racial insults", step: 3, tone: "bad" },
    { label: "Indian National Congress, Dec 1885", step: 4, tone: "good" },
    { label: "Moderates: petitions and debate", step: 5 },
  ],
);

export const associationsLadder: Figure = ladder(
  "Associations in order: 1851 British Indian Association (Calcutta); 1866 East India Association (London); 1870 Poona Sarvajanik Sabha; 1876 Indian Association (Calcutta); 1884 Madras Mahajana Sabha; 1885 Bombay Presidency Association",
  [
    { when: "1851", what: "British Indian Association", step: 1 },
    { when: "1866", what: "East India Association", step: 2 },
    { when: "1870", what: "Poona Sarvajanik Sabha", step: 3 },
    { when: "1876", what: "Indian Association", step: 4 },
    { when: "1884", what: "Madras Mahajana Sabha", step: 5 },
    { when: "1885", what: "Bombay Presidency Association", step: 5 },
  ],
);

export const ilbertChain: Figure = chain(
  "A flowchart: the Ilbert Bill of 1883 would let Indian judges try Europeans; Europeans protested and the government gave way; Indians saw the racial bias, and saw that an all-India protest can work",
  [
    { label: "Ilbert Bill, 1883", step: 1 },
    { label: "Indian judges could try Europeans", step: 2 },
    { label: "Europeans protest; government yields", step: 3, tone: "bad" },
    { label: "Indians see racial bias", step: 4 },
    { label: "All-India protest can work", step: 5, tone: "good" },
  ],
);

export const firstSession: Figure = indiaFigure(
  "A map of the Bombay coast: the first session, planned for Poona, moved to Bombay because of cholera, and met there in December 1885",
  [place(73.86, 18.52, "Poona: cholera", "e", 2, "bad"), move([73.75, 18.6], [73.0, 19.0], 2, "muted"), place(...BOMBAY, "Bombay, Dec 1885", "w", 3, "good")],
  { lon: [70, 76.5], lat: [17, 20.5] },
);

export const sessionsMap: Figure = indiaFigure(
  "A map of India with the first three Congress sessions: Bombay (1885), Calcutta (1886) and Madras (1887)",
  [place(...BOMBAY, "Bombay, 1885", "e"), place(...CALCUTTA, "Calcutta, 1886", "w", 1), place(...MADRAS, "Madras, 1887", "e", 3)],
  { lon: [68, 92], lat: [10, 25] },
);

export const naorojiLadder: Figure = ladder(
  "Dadabhai Naoroji's years: Congress president in 1886; elected to the House of Commons in 1892; president again in 1893; Poverty and Un-British Rule in India in 1901; president a third time in 1906",
  [
    { when: "1886", what: "Congress president" },
    { when: "1892", what: "Elected to House of Commons", tone: "good" },
    { when: "1893", what: "Congress president again" },
    { when: "1901", what: "Poverty and Un-British Rule" },
    { when: "1906", what: "Congress president, third time" },
  ],
);

export const lyttonRipon: Figure = table(
  "A table: under Lytton (1876 to 1880) the Vernacular Press Act and the Arms Act; under Ripon the press act repealed and the Ilbert Bill of 1883",
  [
    { head: "Lytton, 1876–80", step: 1, cells: [{ label: "Vernacular Press Act", step: 2 }, { label: "Arms Act", step: 2 }] },
    { head: "Ripon", step: 1, cells: [{ label: "Press Act repealed", step: 3 }, { label: "Ilbert Bill, 1883", step: 4 }] },
  ],
);

// =============================================================================================================
// C10 Swadeshi and the Extremists
// =============================================================================================================

export const swadeshiLadder: Figure = ladder(
  "Events in order: 1905, Curzon partitions Bengal; 1905, swadeshi and boycott; 1907, the Congress splits at Surat; 1916, reunited at Lucknow",
  [
    { when: "1905", what: "Curzon partitions Bengal", step: 1, tone: "bad" },
    { when: "1905", what: "Swadeshi and boycott", step: 3 },
    { when: "1907", what: "Congress splits at Surat", step: 6, tone: "bad" },
    { when: "1916", what: "Reunited at Lucknow", step: 6, tone: "good" },
  ],
);

export const bengalPartition: Figure = indiaFigure(
  "A map of eastern India: Calcutta; Dacca, the new province's capital, with an arrow joining eastern Bengal to Assam; and Bihar and Orissa, which stayed with western Bengal",
  [
    place(...CALCUTTA, "Calcutta", "w"),
    place(90.41, 23.81, "Dacca", "n", 4, "bad"),
    move([90.0, 24.9], [91.7, 25.9], 4, "muted"),
    region(92.9, 25.75, "Assam", 4),
    region(85.6, 24.9, "Bihar", 5),
    region(84.4, 20.0, "Orissa", 5),
  ],
  { lon: [82, 96.5], lat: [19, 28.5] },
);

export const extremistsVsRevolutionaries: Figure = table(
  "A table: revolutionaries worked through secret societies and bombs, such as the Anushilan Samiti; the Extremists were Congress leaders using open mass agitation, such as Lal-Bal-Pal",
  [
    { head: "Revolutionaries", step: 1, cells: ["Secret societies", "Bombs", { label: "Anushilan Samiti", step: 2 }] },
    { head: "Extremists", step: 3, cells: ["Congress leaders", "Open mass agitation", { label: "Lal-Bal-Pal", step: 4 }] },
  ],
);

export const events1906: Figure = indiaFigure(
  "A map of north and east India in 1906: the Congress at Calcutta declares swaraj its goal; a Muslim deputation meets the Viceroy at Simla in 1906; the Muslim League is founded at Dacca",
  [
    place(...CALCUTTA, "Calcutta: swaraj goal", "w", 1),
    place(77.17, 31.1, "Simla, 1906", "s", 4),
    place(90.41, 23.81, "Dacca", "n", 6, "good"),
  ],
  { lon: [74, 93], lat: [20, 32.5] },
);

export const suratSplit: Figure = diagram(
  "A chart of the Surat session of 1907 splitting into the Moderates, who kept the Congress, and the Extremists, outside it until 1916",
  [0.8, 3.9],
  [
    box([5, 3.4], "Surat session, 1907", undefined, "muted"),
    arrow([4.2, 3.0], [3.0, 2.31], 3, "bad"),
    arrow([5.8, 3.0], [7.0, 2.31], 3, "bad"),
    box([2.6, 1.9], "Moderates", 3),
    box([7.4, 1.9], "Extremists", 3),
    note([2.6, 1.5], "keep the Congress", "s", 4),
    note([7.4, 1.5], "outside until 1916", "s", 4),
  ],
);

export const repressionLadder: Figure = ladder(
  "Events in order: 1907 Lajpat Rai deported to Mandalay; 1908 Tilak jailed at Mandalay; 1910 Aurobindo leaves politics; 1911 the partition annulled and the capital to move to Delhi",
  [
    { when: "1907", what: "Lajpat Rai deported to Mandalay" },
    { when: "1908", what: "Tilak jailed at Mandalay", step: 3 },
    { when: "1910", what: "Aurobindo leaves politics", step: 4 },
    { when: "1911", what: "Partition annulled", step: 5, tone: "good" },
    { when: "1911", what: "Capital to move to Delhi", step: 6 },
  ],
);

export const lucknowPact: Figure = diagram(
  "A diagram of the Lucknow Pact of 1916: the Congress accepts separate electorates for Muslims; the Muslim League joins the demand for self-government",
  [1.1, 4.1],
  [
    note([5, 3.45], "Lucknow, 1916", "n", undefined, undefined),
    box([2.3, 2.2], "Congress"),
    box([7.7, 2.2], "Muslim League"),
    arrow([3.5, 2.55], [6.0, 2.55], 3, "accent"),
    note([4.75, 2.55], "accepts separate electorates", "n", 3, "accent"),
    arrow([6.0, 1.85], [3.5, 1.85], 4, "good"),
    note([4.75, 1.85], "joins demand for self-government", "s", 4, "good"),
  ],
);

export const swadeshiOrder: Figure = ladder(
  "The worked order: 1906 the Muslim League founded at Dacca; 1907 the Congress splits at Surat; 1911 the partition annulled; 1916 the Home Rule Leagues",
  [
    { when: "1906", what: "Muslim League founded, Dacca", step: 1 },
    { when: "1907", what: "Congress splits at Surat", step: 2 },
    { when: "1911", what: "Partition annulled", step: 3 },
    { when: "1916", what: "Home Rule Leagues", step: 4 },
  ],
);

// =============================================================================================================
// C11 Revolutionaries
// =============================================================================================================

export const revolutionMap: Figure = indiaFigure(
  "A map of India with revolutionary actions: in the first phase Poona (1897), Calcutta (1902), Muzaffarpur (1908) and Delhi (1912); in the second phase Kakori (1925) and Delhi again (1929)",
  [
    place(73.86, 18.52, "Poona, 1897", "e", 4),
    place(...CALCUTTA, "Calcutta, 1902", "nw", 4),
    place(85.39, 26.12, "Muzaffarpur, 1908", "sw", 4),
    place(...DELHI, "Delhi, 1912", "w", 4),
    text(geo(...DELHI), "1929", "e", 5, "bad"),
    place(80.79, 26.87, "Kakori, 1925", "w", 5, "bad"),
  ],
  { lon: [70, 96], lat: [16, 33] },
);

export const ghadarLadder: Figure = ladder(
  "Events in order: 1913 the Ghadar Party at San Francisco; 1914 Ghadarites sail home to revolt; 1914 the Komagata Maru turned away; 1914 firing at Budge Budge",
  [
    { when: "1913", what: "Ghadar Party, San Francisco", step: 1 },
    { when: "1914", what: "Ghadarites sail home to revolt", step: 4 },
    { when: "1914", what: "Komagata Maru turned away", step: 5, tone: "bad" },
    { when: "1914", what: "Firing at Budge Budge", step: 6, tone: "bad" },
  ],
);

export const hsraChain: Figure = chain(
  "A flowchart: the HRA, formed in 1924, renamed the HSRA in 1928 with socialism added; the lathi charge at Lahore in October 1928; Lajpat Rai dies in November; Saunders shot in December 1928",
  [
    { label: "HRA, formed 1924", tone: "muted" },
    { label: "Renamed HSRA, 1928: socialism added", step: 1 },
    { label: "Oct 1928: lathi charge at Lahore", step: 3, tone: "bad" },
    { label: "Lajpat Rai dies, November", step: 4, tone: "bad" },
    { label: "Dec 1928: Saunders shot", step: 5 },
  ],
);

export const phasesSort: Figure = table(
  "A table sorting the worked example: first phase, (a) Dhingra in 1909, (c) the Komagata Maru, (d) the Hardinge bomb; second phase, (b) Jatin Das in 1929",
  [
    { head: "First phase", cells: [{ label: "(a) Dhingra, 1909", step: 1 }, { label: "(c) Komagata Maru", step: 2 }, { label: "(d) Hardinge bomb", step: 3 }] },
    { head: "Second phase", cells: [{ label: "(b) Jatin Das, 1929", step: 4 }] },
  ],
);

// =============================================================================================================
// C12 Gandhi's early satyagrahas
// =============================================================================================================

export const gandhiLadder: Figure = ladder(
  "Events in order: 1893 Gandhi goes to South Africa; 1915 returns to India; 1917 to 1918 three local struggles; 1919 the Rowlatt Act protest; 13 April 1919 Jallianwala Bagh",
  [
    { when: "1893", what: "To South Africa", step: 1 },
    { when: "1915", what: "Returns to India", step: 3 },
    { when: "1917–18", what: "Three local struggles", step: 4 },
    { when: "1919", what: "Rowlatt Act protest", step: 5 },
    { when: "13 Apr 1919", what: "Jallianwala Bagh", step: 6, tone: "bad" },
  ],
);

const plot = (i: number, row: number, step?: number, tone?: Tone): FigureElement => ({ kind: "box", at: [r(0.95 + i * 0.9), row], w: 0.8, h: 0.8, ...st(step, tone) });

export const tinkathia: Figure = diagram(
  "A tenant's land drawn as 20 equal plots in two rows; under the tinkathia system 3 of the 20 plots are coloured: indigo for the planters",
  [0, 3.5],
  [
    note([5, 2.85], "A tenant's land, in 20 equal parts", "n", undefined, undefined),
    ...Array.from({ length: 10 }, (_, i) => plot(i, 2.0, undefined, "muted")),
    ...Array.from({ length: 10 }, (_, i) => plot(i, 1.1, undefined, "muted")),
    ...Array.from({ length: 3 }, (_, i) => plot(i, 1.1, 2, "bad")),
    note([1.85, 0.6], "3 of 20 parts: indigo", "s", 2, "bad"),
  ],
);

export const earlySatyagrahas: Figure = indiaFigure(
  "A map of north and west India with Gandhi's three early struggles: Champaran in Bihar (1917), Ahmedabad (1918) and Kheda (1918)",
  [place(84.92, 26.65, "Champaran, 1917", "sw"), place(72.58, 23.03, "Ahmedabad, 1918", "ne"), place(72.68, 22.75, "Kheda, 1918", "e", 1, "bad")],
  { lon: [68, 90], lat: [19, 29] },
);

export const jallianwalaLadder: Figure = ladder(
  "Events of April 1919: 6 April a nationwide hartal; 10 April Kitchlew and Satyapal arrested; 13 April firing at Jallianwala Bagh, 379 killed by the official figure; then martial law in Punjab",
  [
    { when: "6 Apr 1919", what: "Nationwide hartal" },
    { when: "10 Apr", what: "Kitchlew and Satyapal arrested" },
    { when: "13 Apr", what: "Firing at Jallianwala Bagh", step: 1, tone: "bad" },
    { when: "13 Apr", what: "379 killed (official figure)", step: 4, tone: "bad" },
    { when: "then", what: "Martial law in Punjab", step: 5 },
  ],
);

export const gandhiOrder: Figure = ladder(
  "The worked order: January 1915 Gandhi lands at Bombay; April 1917 Champaran; 1918 Kheda; March 1919 the Rowlatt Act passed",
  [
    { when: "Jan 1915", what: "Gandhi lands at Bombay", step: 1 },
    { when: "Apr 1917", what: "Champaran", step: 2 },
    { when: "1918", what: "Kheda", step: 3 },
    { when: "Mar 1919", what: "Rowlatt Act passed", step: 4 },
  ],
);

// =============================================================================================================
// C13 Non-Cooperation
// =============================================================================================================

export const twoCauses: Figure = diagram(
  "A diagram: the Rowlatt Act and Jallianwala Bagh, and the Khilafat movement, joining in Non-Cooperation from 1920 to 1922: giving up titles, schools, courts, councils and foreign cloth",
  [0.6, 3.9],
  [
    box([2.5, 3.4], "Rowlatt, Jallianwala", 1, "bad"),
    box([7.5, 3.4], "Khilafat movement", 2),
    arrow([3.2, 2.98], [4.4, 2.12], 5),
    arrow([6.8, 2.98], [5.6, 2.12], 5),
    box([5, 1.7], "Non-cooperation, 1920–22", 5, "good"),
    note([5, 1.3], "titles, schools, courts, councils, cloth", "s", 5),
  ],
);

export const ncmProgramme: Figure = chain(
  "Boxes listing the Non-Cooperation programme: give up titles and honours; boycott schools, courts and councils; boycott foreign cloth and wear khadi; spin on the charkha; the Tilak Swaraj Fund; if the government struck back, civil disobedience",
  [
    { label: "Give up titles and honours", step: 1 },
    { label: "Boycott schools, courts, councils", step: 2 },
    { label: "Boycott foreign cloth; wear khadi", step: 3 },
    { label: "Spin on the charkha", step: 4 },
    { label: "Tilak Swaraj Fund", step: 5 },
    { label: "If struck back: civil disobedience", step: 6, tone: "bad" },
  ],
  { head: { label: "Non-cooperation programme" }, arrows: false },
);

export const nationalInstitutions: Figure = indiaFigure(
  "A map of north and west India with national institutions: Jamia Millia Islamia at Aligarh in 1920, with an arrow to Delhi, where it later moved; Gujarat Vidyapith at Ahmedabad; Kashi Vidyapith at Varanasi",
  [
    place(78.08, 27.88, "Aligarh: Jamia, 1920", "s", 2),
    move([77.98, 27.97], [77.33, 28.53], 2, "muted"),
    place(...DELHI, "Delhi", "w", 2),
    place(72.58, 23.03, "Gujarat Vidyapith", "e", 3),
    place(82.97, 25.32, "Kashi Vidyapith", "s", 3),
  ],
  { lon: [68, 88], lat: [20, 31] },
);

export const beyondCities: Figure = table(
  "A table of risings beyond the cities: Awadh, peasants under Baba Ramchandra; the Gudem hills, tribal fighters under Alluri Sitaram Raju; Assam, plantation workers heading home; Punjab, the Akalis freeing the gurdwaras; Malabar, the Moplah revolt of 1921",
  [
    { head: "Where", w: 2.6, cells: ["Awadh", "Gudem hills", "Assam", "Punjab", "Malabar"] },
    {
      head: "Who rose",
      w: 7.1,
      cells: ["Peasants: Baba Ramchandra", "Tribal fighters: Sitaram Raju", "Plantation workers head home", "Akalis: free the gurdwaras", { label: "Moplah peasants revolt, 1921", tone: "bad" }],
    },
  ],
  { rowSteps: [1, 2, 3, 4, 5] },
);

export const chauriChaura: Figure = indiaFigure(
  "A map of India: the Prince of Wales lands at Bombay to a hartal in November 1921; Bardoli, where mass civil disobedience was to begin; Chauri Chaura, where a police station was burnt in February 1922",
  [
    place(...BOMBAY, "Bombay, Nov 1921", "e", 1),
    place(73.11, 21.12, "Bardoli", "e", 2),
    place(83.58, 26.65, "Chauri Chaura, 1922", "s", 3, "bad"),
  ],
  { lon: [68, 88], lat: [17, 29] },
);

export const afterNcm: Figure = diagram(
  "A chart of the Congress after 1922: the pro-changers, who formed the Swaraj Party in 1923 under C. R. Das and Motilal Nehru; the no-changers, such as Patel, Prasad and C. Rajagopalachari",
  [0.3, 3.9],
  [
    box([5, 3.4], "Congress after 1922", undefined, "muted"),
    arrow([4.2, 3.0], [3.0, 2.31], 4),
    box([2.6, 1.9], "Pro-changers", 4),
    note([2.6, 1.5], "Swaraj Party, 1923", "s", 4),
    note([2.6, 1.0], "Das, Motilal Nehru", "s", 4),
    arrow([5.8, 3.0], [7.0, 2.31], 5),
    box([7.4, 1.9], "No-changers", 5),
    note([7.4, 1.5], "Patel, Prasad,", "s", 6),
    note([7.4, 1.0], "C. Rajagopalachari", "s", 6),
  ],
);

export const ncmOrder: Figure = ladder(
  "The worked order: April 1919 firing at Jallianwala Bagh; September 1920 the Calcutta session; November 1921 the Prince of Wales meets a hartal; 1924 the caliphate abolished",
  [
    { when: "Apr 1919", what: "Jallianwala Bagh firing", step: 1 },
    { when: "Sep 1920", what: "Calcutta session", step: 2 },
    { when: "Nov 1921", what: "Prince of Wales: hartal", step: 3 },
    { when: "1924", what: "Caliphate abolished", step: 4 },
  ],
);

// =============================================================================================================
// C14 Civil Disobedience
// =============================================================================================================

export const cdmLadder: Figure = ladder(
  "Events in order: 1922 Non-Cooperation ends; 1927 the Simon Commission appointed; 1929 the goal of complete independence; 1930 the salt law broken; 1931 a pact with Irwin and talks in London; 1934 the movement withdrawn",
  [
    { when: "1922", what: "Non-Cooperation ends", tone: "muted" },
    { when: "1927", what: "Simon Commission appointed", step: 2 },
    { when: "1929", what: "Goal: complete independence", step: 3 },
    { when: "1930", what: "Salt law broken", step: 4, tone: "bad" },
    { when: "1931", what: "Pact with Irwin; London talks", step: 5 },
    { when: "1934", what: "Movement withdrawn", step: 6 },
  ],
);

export const nehruVsJinnah: Figure = table(
  "A table: the Nehru Report of 1928 asked for dominion status and joint electorates; Jinnah's Fourteen Points of 1929 set out the League's demands, including separate electorates",
  [
    { head: "Nehru Report, 1928", cells: ["Dominion status", "Joint electorates"] },
    { head: "Fourteen Points, 1929", step: 2, cells: ["League's demands", { label: "Separate electorates", step: 3 }] },
  ],
);

export const dandiMarch: Figure = indiaFigure(
  "A map of south Gujarat: Gandhi's march from Sabarmati on 12 March 1930, over 240 miles south to Dandi on the coast, where he made salt on 6 April",
  [
    place(72.58, 23.06, "Sabarmati, 12 March 1930", "e", 1),
    {
      kind: "curve",
      points: [geo(72.58, 23.06), geo(72.86, 22.69), geo(73.1, 22.4), geo(73.3, 21.9), geo(73.25, 21.5), geo(72.9, 21.17), geo(72.95, 20.95)],
      tone: "bad",
      step: 2,
    },
    move([72.95, 20.95], [72.82, 20.89], 2),
    note(geo(73.45, 22.0), "over 240 miles", "e", 2),
    place(72.8, 20.89, "Dandi, 6 April", "w", 3, "bad"),
  ],
  { lon: [70.5, 75.5], lat: [20.2, 23.6] },
);

export const poonaPact: Figure = table(
  "A table: the Communal Award of 1932 gave the depressed classes separate electorates; the Poona Pact gave them reserved seats, filled by the votes of the general electorate",
  [
    { head: "Communal Award", cells: ["Separate electorates", "for depressed classes"] },
    { head: "Poona Pact", step: 1, cells: [{ label: "Reserved seats", step: 2, tone: "good" }, { label: "General voters choose", step: 3 }] },
  ],
);

export const cdmOrder: Figure = ladder(
  "The worked order: February 1928 the Simon Commission arrives; 1928 the Nehru Report; December 1929 purna swaraj at Lahore; 31 January 1930 eleven demands to Irwin",
  [
    { when: "Feb 1928", what: "Simon Commission arrives", step: 1 },
    { when: "1928", what: "Nehru Report", step: 2 },
    { when: "Dec 1929", what: "Purna swaraj at Lahore", step: 3 },
    { when: "31 Jan 1930", what: "Eleven demands to Irwin", step: 4 },
  ],
);

// =============================================================================================================
// C15 Quit India and the INA
// =============================================================================================================

export const quitIndiaLadder: Figure = ladder(
  "Events in order: 1939 India taken into the war; 1940 and 1942 British offers fail; August 1942 Quit India and the leaders jailed; 1943 Bose leads the INA; 1945 to 1946 the INA trials and the naval revolt",
  [
    { when: "1939", what: "India taken into the war", step: 1 },
    { when: "1940, 1942", what: "British offers fail", step: 2 },
    { when: "Aug 1942", what: "Quit India; leaders jailed", step: 3, tone: "bad" },
    { when: "1943", what: "Bose leads the INA", step: 5 },
    { when: "1945–46", what: "INA trials, naval revolt", step: 6 },
  ],
);

export const parallelGovernments: Figure = indiaFigure(
  "A map of India with parallel governments of the Quit India movement: Ballia in August 1942, Tamluk from 1942 to 1944, and Satara into 1945",
  [
    place(84.15, 25.76, "Ballia, Aug 1942", "s", 2),
    place(87.92, 22.3, "Tamluk, 1942–44", "w", 3),
    place(74.0, 17.68, "Satara, into 1945", "e", 4, "good"),
  ],
  { lon: [70, 92], lat: [15, 29] },
);

export const wavellCouncil: Figure = diagram(
  "A chart of the Wavell Plan's Executive Council: the Viceroy and the Commander-in-Chief, with all other members Indian; caste Hindus and Muslims in equal numbers",
  [0.2, 4.0],
  [
    note([5, 3.35], "Wavell Plan: Executive Council", "n", undefined, undefined),
    box([2.6, 2.75], "Viceroy", 3, "muted"),
    box([7.0, 2.75], "Commander-in-Chief", 3, "muted"),
    note([5, 2.35], "all other members Indian", "s", 3),
    box([2.6, 1.2], "Caste Hindus", 4),
    note([4.85, 1.2], "=", "e", 4, "accent"),
    box([7.4, 1.2], "Muslims", 4),
    note([5, 0.8], "equal numbers", "s", 4),
  ],
);

export const boseLadder: Figure = ladder(
  "Subhas Chandra Bose's years: 1938 Congress president at Haripura; 1939 re-elected at Tripuri; May 1939 forms the Forward Bloc; January 1941 escapes to Germany",
  [
    { when: "1938", what: "Congress president, Haripura", step: 1 },
    { when: "1939", what: "Re-elected at Tripuri", step: 1 },
    { when: "May 1939", what: "Forms the Forward Bloc", step: 3 },
    { when: "Jan 1941", what: "Escapes to Germany", step: 4 },
  ],
);

export const inaChain: Figure = chain(
  "A chain: the Indian Independence League; the first INA formed by Mohan Singh in 1942; Subhas Bose takes over in 1943; the Provisional Government of Free India proclaimed on 21 October 1943",
  [
    { label: "Indian Independence League", step: 1 },
    { label: "1942: first INA, Mohan Singh", step: 2 },
    { label: "1943: Subhas Bose takes over", step: 3 },
    { label: "21 Oct 1943: Provisional Government", step: 4, tone: "good" },
  ],
);

export const imphalKohima: Figure = indiaFigure(
  "A map of India's north-east: an arrow from Burma towards Imphal and Kohima, the INA's attack of 1944, and an arrow back into Burma, its retreat",
  [
    place(93.94, 24.82, "Imphal", "w", 2),
    place(94.11, 25.67, "Kohima", "w", 2),
    move([96.8, 23.7], [94.3, 24.7], 2),
    move([94.3, 24.35], [96.8, 23.3], 3, "muted"),
    region(96.2, 22.2, "Burma", 2),
  ],
  { lon: [88, 97.5], lat: [21.5, 28] },
);

export const quitIndiaOrder: Figure = ladder(
  "The worked order: October 1943 the Provisional Government; May 1944 Gandhi released; November 1945 the Red Fort trial begins; February 1946 the naval ratings rise",
  [
    { when: "Oct 1943", what: "Provisional Government", step: 1 },
    { when: "May 1944", what: "Gandhi released", step: 2 },
    { when: "Nov 1945", what: "Red Fort trial begins", step: 3 },
    { when: "Feb 1946", what: "Naval ratings rise", step: 4 },
  ],
);

// =============================================================================================================
// C16 Independence and partition
// =============================================================================================================

export const partitionIdea: Figure = diagram(
  "A chart: British India; the Congress wants one India, the Muslim League wants Pakistan; the 3 June 1947 plan partitions it into Pakistan, free on 14 August, and India, free on 15 August",
  [-0.3, 4.8],
  [
    box([5, 4.3], "British India", undefined, "muted"),
    box([2.6, 2.9], "Congress: one India", 3),
    box([7.4, 2.9], "League: Pakistan", 4),
    box([5, 1.5], "3 June 1947: partition", 6, "bad"),
    arrow([4.0, 1.1], [3.2, 0.6], 6),
    arrow([6.0, 1.1], [6.8, 0.6], 6),
    box([2.6, 0.2], "Pakistan, 14 Aug", 6, "good"),
    box([7.4, 0.2], "India, 15 Aug", 6, "good"),
  ],
);

const section = (y: number, name: string, provinces: string, step: number): FigureElement[] => [
  box([1.35, y], name, step),
  text([2.65, y], provinces, "e", step),
];

export const threeSections: Figure = diagram(
  "A chart of the Cabinet Mission plan: a Union of India for foreign affairs, defence and communications; Section A, Madras, Bombay and the United Provinces; Section B, Punjab, Sind and the North-West Frontier; Section C, Bengal and Assam",
  [0.1, 4.7],
  [
    box([5, 4.2], "Union of India", 1),
    note([5, 3.8], "foreign affairs, defence, communications", "s", 1),
    ...section(2.6, "Section A", "Madras, Bombay, United Provinces", 4),
    ...section(1.6, "Section B", "Punjab, Sind, N-W Frontier", 5),
    ...section(0.6, "Section C", "Bengal and Assam", 6),
  ],
);

export const groupingDispute: Figure = table(
  "A table: the League wanted grouping compulsory and Sections B and C strong, and withdrew in July 1946; the Congress wanted provinces free to choose",
  [
    { head: "Muslim League", step: 3, cells: ["Grouping compulsory", { label: "B and C strong", step: 4 }, { label: "Withdraws, July 1946", step: 6, tone: "bad" }] },
    { head: "Congress", step: 5, cells: ["Provinces choose"] },
  ],
  { title: { label: "Cabinet Mission plan: accepted, June 1946" } },
);

export const assemblyLadder: Figure = ladder(
  "Events in order: July 1946 members elected by the provincial assemblies; 9 December 1946 first meeting; 11 December Rajendra Prasad president; 13 December the Objectives Resolution",
  [
    { when: "Jul 1946", what: "Members elected by assemblies" },
    { when: "9 Dec 1946", what: "First meeting", step: 3 },
    { when: "11 Dec", what: "Rajendra Prasad president", step: 4 },
    { when: "13 Dec", what: "Objectives Resolution", step: 5, tone: "good" },
  ],
);

export const directAction: Figure = indiaFigure(
  "A map of north and east India: riots at Calcutta on Direct Action Day, 16 August 1946, spreading to Noakhali and Bihar, and later to Punjab",
  [
    place(...CALCUTTA, "Calcutta, 16 Aug 1946", "w", 2, "bad"),
    { kind: "point", at: geo(91.1, 22.87), step: 4, tone: "bad" },
    { kind: "segment", from: geo(91.1, 22.87), to: geo(90.5, 21.3), tone: "muted", step: 4 },
    text(geo(90.5, 21.3), "Noakhali", "s", 4, "bad"),
    region(85.6, 25.1, "Bihar", 4),
    region(75.4, 30.2, "Punjab", 5),
  ],
  { lon: [72, 93], lat: [20, 33] },
);

export const june3Table: Figure = table(
  "A table of the 3 June plan: Punjab and Bengal decided by their assemblies and divided; the North-West Frontier and Sylhet decided by referendum, for Pakistan",
  [
    { head: "Province", cells: ["Punjab", "Bengal", "N-W Frontier", "Sylhet"] },
    { head: "Decided by", cells: [{ label: "Assembly", step: 4 }, { label: "Assembly", step: 4 }, { label: "Referendum", step: 5 }, { label: "Referendum", step: 5 }] },
    { head: "Result", cells: [{ label: "Divided", step: 6, tone: "bad" }, { label: "Divided", step: 6, tone: "bad" }, { label: "Pakistan", step: 6 }, { label: "Pakistan", step: 6 }] },
  ],
);

export const freedomDates: Figure = ladder(
  "Events of 1947 in order: 3 June the Mountbatten plan; July the Indian Independence Act; 14 August Pakistan independent; 15 August India independent; 17 August the Radcliffe awards published",
  [
    { when: "3 Jun 1947", what: "Mountbatten plan" },
    { when: "Jul 1947", what: "Indian Independence Act" },
    { when: "14 Aug", what: "Pakistan independent" },
    { when: "15 Aug", what: "India independent", tone: "good" },
    { when: "17 Aug", what: "Radcliffe awards published", step: 2, tone: "bad" },
  ],
);

export const partitionMigration: Figure = indiaFigure(
  "A map of north and east India: Punjab and Bengal, where the killing was worst; pairs of arrows both ways across the new borders in Punjab and Bengal, marked refugees; Noakhali, where Gandhi walked for peace; Calcutta, where he was on 15 August",
  [
    region(76.6, 29.6, "Punjab", 1),
    region(88.0, 23.0, "Bengal", 1),
    move([72.4, 32.1], [76.0, 32.1], 3),
    move([76.0, 31.4], [72.4, 31.4], 3),
    note(geo(72.3, 31.75), "refugees", "w", 3, "bad"),
    move([87.5, 25.2], [89.6, 25.2], 3),
    move([89.6, 24.6], [87.5, 24.6], 3),
    { kind: "point", at: geo(91.1, 22.87), step: 4 },
    { kind: "segment", from: geo(91.1, 22.87), to: geo(90.5, 21.3), tone: "muted", step: 4 },
    text(geo(90.5, 21.3), "Noakhali", "s", 4),
    place(...CALCUTTA, "Calcutta", "w", 5),
  ],
  { lon: [68, 93], lat: [20, 34] },
);

export const partitionOrder: Figure = ladder(
  "The worked order: 16 May 1946 the Cabinet Mission plan; 2 September 1946 the Interim Government; July 1947 the Indian Independence Act; 17 August 1947 the Radcliffe awards",
  [
    { when: "16 May 1946", what: "Cabinet Mission plan", step: 1 },
    { when: "2 Sep 1946", what: "Interim Government", step: 2 },
    { when: "Jul 1947", what: "Indian Independence Act", step: 3 },
    { when: "17 Aug 1947", what: "Radcliffe awards", step: 4 },
  ],
);

// =============================================================================================================
// C17 Post-independence India
// =============================================================================================================

const task = (y: number, name: string, how: string, step: number): FigureElement[] => [box([1.6, y], name, 2, undefined, 2.6), text([3.1, y], how, "e", step)];

export const threeTasks: Figure = diagram(
  "Three tasks after 1947: unity, through the princely states and then language states; democracy, through the general election of 1951 to 1952; the economy, through planning",
  [0.3, 4.0],
  [
    note([5, 3.45], "After 1947: three tasks", "n", undefined, undefined),
    ...task(2.8, "Unity", "princely and language states", 4),
    ...task(1.8, "Democracy", "general election, 1951–52", 5),
    ...task(0.8, "Economy", "planning", 6),
  ],
);

export const accessionMap: Figure = indiaFigure(
  "A map of India with four difficult cases: Junagadh (1948), Hyderabad (1948), Kashmir (1947) and Manipur (1949)",
  [
    { kind: "point", at: geo(70.46, 21.52), step: 1 },
    { kind: "segment", from: geo(70.46, 21.52), to: geo(68.8, 20.2), tone: "muted", step: 1 },
    text(geo(68.8, 20.2), "Junagadh", "s", 1),
    text(geo(68.8, 19.05), "1948", "s", 1),
    place(78.47, 17.38, "Hyderabad, 1948", "e", 3),
    place(74.8, 34.08, "Kashmir, 1947", "e", 4),
    place(93.94, 24.82, "Manipur, 1949", "w", 6),
  ],
  { lon: [66, 96], lat: [14, 36] },
);

export const frenchPortuguese: Figure = indiaFigure(
  "A map of south and west India: Pondicherry, handed over by France in 1954; Daman and Diu; and Goa, freed from Portuguese rule in 1961",
  [
    place(79.81, 11.93, "Pondicherry, 1954", "w", 2),
    place(72.83, 20.4, "Daman", "e", 3),
    place(70.98, 20.71, "Diu", "s", 3),
    place(73.83, 15.49, "Goa, 1961", "e", 4, "good"),
  ],
  { lon: [69, 82], lat: [10.5, 21.5] },
);

export const reorganisationLadder: Figure = ladder(
  "Events in order: October 1953 Andhra State formed; 1953 the commission under Fazl Ali; 1955 it reports; 1956 fourteen states and six union territories; 1960 Maharashtra and Gujarat; 1966 Haryana separated from Punjab",
  [
    { when: "Oct 1953", what: "Andhra State formed", tone: "muted" },
    { when: "1953", what: "Commission under Fazl Ali", step: 1 },
    { when: "1955", what: "Commission reports", step: 2 },
    { when: "1956", what: "14 states, 6 union territories", step: 3, tone: "good" },
    { when: "1960", what: "Maharashtra and Gujarat", step: 4 },
    { when: "1966", what: "Haryana separated from Punjab", step: 5 },
  ],
);

const SEAT = 9.2 / 489;
export const firstElection: Figure = diagram(
  "A bar of the 489 Lok Sabha seats in 1951 to 1952: 364 won by the Congress, the other 125 by the rest",
  [0.6, 2.8],
  [
    note([5, 2.0], "Lok Sabha, 1951–52: 489 seats", "n", undefined, undefined),
    { kind: "area", points: [[0.4, 1.2], [r(0.4 + 364 * SEAT), 1.2], [r(0.4 + 364 * SEAT), 2.0], [0.4, 2.0]], tone: "accent" },
    { kind: "area", points: [[r(0.4 + 364 * SEAT), 1.2], [9.6, 1.2], [9.6, 2.0], [r(0.4 + 364 * SEAT), 2.0]], tone: "muted" },
    note([3.8, 1.2], "Congress: 364", "s", undefined, "accent"),
    note([8.4, 1.2], "the other 125", "s"),
  ],
);

export const planningLadder: Figure = ladder(
  "Events in order: March 1950 the Planning Commission; 1951 Bhoodan begins at Pochampally; 1951 to 1956 the First Plan, agriculture first; 1956 to 1961 the Second Plan, heavy industry",
  [
    { when: "Mar 1950", what: "Planning Commission", step: 1 },
    { when: "1951", what: "Bhoodan begins, Pochampally", step: 4 },
    { when: "1951–56", what: "First Plan: agriculture", step: 2 },
    { when: "1956–61", what: "Second Plan: heavy industry", step: 3 },
  ],
);

export const postOrder: Figure = ladder(
  "The worked order: March 1950 the Planning Commission; 1954 Panchsheel; 1955 Bandung; 1961 the Belgrade summit",
  [
    { when: "Mar 1950", what: "Planning Commission", step: 1 },
    { when: "1954", what: "Panchsheel", step: 2 },
    { when: "1955", what: "Bandung", step: 3 },
    { when: "1961", what: "Belgrade summit", step: 4 },
  ],
);
