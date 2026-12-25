import type { Figure, FigureElement, Pt } from "../../types.ts";

/**
 * Figures for World History: dated lines of events, flowcharts of causes and results, and comparison tables.
 * There is no world map helper, so voyages and wars are drawn as sequences, not routes. Every date and number
 * on a figure is in the lesson text; steps match the points of the slide each figure sits on.
 */

type Tone = FigureElement["tone"];
type At = FigureElement["labelAt"];

const r = (v: number) => Math.round(v * 1000) / 1000;
const extra = (step?: number, tone?: Tone) => ({ ...(step ? { step } : {}), ...(tone ? { tone } : {}) });
/** A box wide enough for its one-line label, with a little room on each side. */
const fit = (label: string) => r((label.length * 8.5 + 24) / 40);

const box = (at: Pt, label: string, step?: number, tone?: Tone, w = fit(label), h = 0.75): FigureElement => ({ kind: "box", at, w, h, label, ...extra(step, tone) });
const note = (at: Pt, label: string, step?: number, tone: Tone = "muted", labelAt: At = "s"): FigureElement => ({ kind: "label", at, label, labelAt, ...extra(step, tone) });
const text = (at: Pt, label: string, step?: number, labelAt: At = "n", tone?: Tone): FigureElement => ({ kind: "label", at, label, labelAt, ...extra(step, tone) });
const arrow = (from: Pt, to: Pt, step?: number): FigureElement => ({ kind: "vector", from, to, tone: "muted", ...extra(step) });
const fig = (alt: string, y: [number, number], elements: FigureElement[]): Figure => ({ alt, axes: "none", view: { x: [0, 10], y }, elements });

// ---- Layout helpers --------------------------------------------------------------------------------------------

type Link = { label: string; step?: number; tone?: Tone; notes?: [string, number?][]; plain?: boolean };

/** Boxes down the page joined by arrows (a `plain` link has no arrow before it), with notes under a box. */
function chain(links: Link[], top: number, x = 5): { elements: FigureElement[]; bottom: number } {
  const elements: FigureElement[] = [];
  let cursor = top;
  let prevStep = 0;
  links.forEach((l, i) => {
    if (i > 0) {
      if (!l.plain) elements.push(arrow([x, r(cursor - 0.08)], [x, r(cursor - 0.5)], Math.max(prevStep, l.step ?? 0) || undefined));
      cursor -= 0.58;
    }
    const y = r(cursor - 0.375);
    elements.push(box([x, y], l.label, l.step, l.tone));
    cursor = y - 0.375;
    (l.notes ?? []).forEach(([t, s], j) => {
      const ny = r(y - 0.45 - j * 0.5);
      elements.push(note([x, ny], t, s ?? l.step));
      cursor = ny - 0.55;
    });
    prevStep = Math.max(l.step ?? 0, ...(l.notes ?? []).map(([, s]) => s ?? 0));
  });
  return { elements, bottom: r(cursor) };
}

type Ev = { year?: string; label: string; step?: number; tone?: Tone; sub?: string; subStep?: number; gap?: boolean };

/**
 * Events in order down a line: the year to the left of each dot, the event to its right. The muted line joins
 * neighbouring events once both have appeared; a `gap` event starts a new line.
 */
function dated(events: Ev[], top: number): { elements: FigureElement[]; bottom: number } {
  const lx = r(Math.max(...events.map((e) => (e.year ?? "").length)) * 8.5 / 40 + 0.45);
  const lines: FigureElement[] = [];
  const elements: FigureElement[] = [];
  let y = top - 0.35;
  let last = y;
  events.forEach((e, i) => {
    if (i > 0) {
      y -= events[i - 1].sub ? 1.33 : 0.85;
      if (e.gap) y -= 0.4;
      else {
        const step = Math.max(events[i - 1].step ?? 0, e.step ?? 0);
        lines.push({ kind: "segment", from: [lx, r(last)], to: [lx, r(y)], tone: "muted", ...extra(step) });
      }
    }
    const at: Pt = [lx, r(y)];
    elements.push({ kind: "point", at, label: e.label, labelAt: "e", ...extra(e.step, e.tone) });
    if (e.year) elements.push(text(at, e.year, e.step, "w"));
    if (e.sub) elements.push(note([lx, r(y - 0.48)], e.sub, e.subStep ?? e.step, "muted", "e"));
    last = y;
  });
  const lastSub = events[events.length - 1].sub;
  return { elements: [...lines, ...elements], bottom: r(last - (lastSub ? 0.8 : 0.32)) };
}

type Pair = { key?: string; value: string; step?: number; tone?: Tone };

/** A two-column table: a key in a box on the left, its value to the right; a row with no key is a muted second line. */
function pairs(rows: Pair[], top: number, keyW: number): { elements: FigureElement[]; bottom: number } {
  const elements: FigureElement[] = [];
  let y = top - 0.35;
  rows.forEach((p, i) => {
    if (i > 0) y -= p.key ? (rows[i - 1].key ? 0.95 : 0.75) : 0.6;
    const at: Pt = [r(keyW + 0.3), r(y)];
    if (p.key) {
      elements.push(box([r(0.15 + keyW / 2), r(y)], p.key, p.step, p.tone, keyW, 0.7));
      elements.push(text(at, p.value, p.step, "e"));
    } else elements.push(note(at, p.value, p.step, "muted", "e"));
  });
  return { elements, bottom: r(y - 0.4) };
}

/** A worked example's matching: each work on the left, an arrow, and its maker appearing with its step. */
function match(alt: string, rows: [string, string][], leftW: number, rightW: number): Figure {
  const n = rows.length;
  const lx = r(0.15 + leftW / 2);
  const rx = r(9.85 - rightW / 2);
  const elements: FigureElement[] = [];
  rows.forEach(([work, maker], i) => {
    const y = r((n - 1 - i) * 1.0 + 0.5);
    elements.push(box([lx, y], work, undefined, "muted", leftW, 0.7));
    elements.push(arrow([r(0.15 + leftW + 0.12), y], [r(9.85 - rightW - 0.12), y], i + 1));
    elements.push(box([rx, y], maker, i + 1, undefined, rightW, 0.7));
  });
  return fig(alt, [0, n], elements);
}

const datedFig = (alt: string, events: Ev[], head?: [string, number?]): Figure => {
  const top = head ? 9.4 : 10;
  const d = dated(events, top);
  const elements = head ? [text([5, 9.55], head[0], head[1]), ...d.elements] : d.elements;
  return fig(alt, [d.bottom, head ? 10.2 : 10], elements);
};

const chainFig = (alt: string, links: Link[]): Figure => {
  const c = chain(links, 10);
  return fig(alt, [r(c.bottom - 0.1), 10.1], c.elements);
};

// ---- C01 Renaissance, voyages and the new science --------------------------------------------------------------

const col = [1.65, 5, 8.35];
export const renaissanceIdea = fig(
  "A diagram: the Renaissance, a rebirth of ancient learning, at the top; below it six boxes: humanists (this-world life), realistic art (the human body), printing (Gutenberg), the Reformation (Martin Luther), sea routes (India, the Americas) and the Sun at the centre (astronomers)",
  [0.5, 5.6],
  [
    box([5, 4.9], "Renaissance: rebirth of ancient learning", 1),
    box([col[0], 3.5], "Humanists", 2, undefined, 3.1),
    note([col[0], 3.05], "this-world life", 2),
    box([col[1], 3.5], "Realistic art", 3, undefined, 3.1),
    note([col[1], 3.05], "the human body", 3),
    box([col[2], 3.5], "Printing", 4, undefined, 3.1),
    note([col[2], 3.05], "Gutenberg", 4),
    box([col[0], 1.7], "Reformation", 5, undefined, 3.1),
    note([col[0], 1.25], "Martin Luther", 5),
    box([col[1], 1.7], "Sea routes", 6, undefined, 3.1),
    note([col[1], 1.25], "India, Americas", 6),
    box([col[2], 1.7], "Sun at centre", 6, undefined, 3.1),
    note([col[2], 1.25], "astronomers", 6),
  ],
);

export const italianCities = chainFig(
  "A flowchart: Italian city-states such as Florence and Venice (a city-state rules itself and its land), then trade and banking make families rich, then patrons pay artists and scholars (the Medici, bankers of Florence), leading to the Renaissance, a rebirth",
  [
    { label: "Italian city-states: Florence, Venice", step: 2, notes: [["a city-state rules itself and its land", 3]] },
    { label: "Trade and banking: rich families", step: 4 },
    { label: "Patrons pay artists and scholars", step: 5, notes: [["the Medici, bankers of Florence", 6]] },
    { label: "Renaissance: a rebirth", step: 1, tone: "good" },
  ],
);

export const humanities = fig(
  "A diagram: the humanities, five boxes (grammar, rhetoric, poetry, history, moral philosophy), with an arrow to humanists, who read ancient Greek and Roman authors, and Petrarch, the father of humanism",
  [-0.15, 5.7],
  [
    box([5, 5.2], "The humanities", 1, "muted"),
    box([1.8, 4.25], "Grammar", 1, undefined, 2.9),
    box([5, 4.25], "Rhetoric", 1, undefined, 2.9),
    box([8.2, 4.25], "Poetry", 1, undefined, 2.9),
    box([3.2, 3.35], "History", 1, undefined, 2.9),
    box([6.8, 3.35], "Moral philosophy", 1, undefined, 4.0),
    arrow([5, 2.85], [5, 2.42], 1),
    box([5, 2.0], "Humanists", 1),
    note([5, 1.55], "read ancient Greek and Roman authors", 2),
    box([5, 0.35], "Petrarch: father of humanism", 3, "good"),
  ],
);

const writersRows = pairs(
  [
    { key: "Dante", value: "Florence: Divine Comedy", step: 1 },
    { value: "in Italian, not Latin", step: 2 },
    { key: "Machiavelli", value: "Florence: The Prince", step: 3 },
    { key: "Erasmus", value: "Holland: criticised the Church", step: 4 },
    { key: "Thomas More", value: "England: Utopia", step: 4 },
    { value: "Erasmus and More stayed Catholic", step: 5 },
  ],
  5,
  2.8,
);
export const writers = fig(
  "A table of writers: Dante of Florence, the Divine Comedy, in Italian, not Latin; Machiavelli of Florence, The Prince; Erasmus of Holland, who criticised the Church; Thomas More of England, Utopia; Erasmus and More stayed Catholic",
  [writersRows.bottom, 5],
  writersRows.elements,
);

const vp: Pt = [5, 6.9];
const artistRows = pairs(
  [
    { key: "Leonardo", value: "Mona Lisa, The Last Supper", step: 3 },
    { value: "anatomy, flying machines", step: 4 },
    { key: "Michelangelo", value: "Sistine Chapel ceiling, David", step: 5 },
    { key: "Raphael", value: "The School of Athens", step: 6 },
  ],
  4.4,
  3.0,
);
export const artists = fig(
  "A sketch of perspective, under the words 'Realism: as things really look': floor lines running to one point, labelled 'perspective: a flat picture looks deep'; then a table: Leonardo, the Mona Lisa and The Last Supper, and studies of anatomy and flying machines; Michelangelo, the Sistine Chapel ceiling and David; Raphael, The School of Athens",
  [artistRows.bottom, 8.4],
  [
    text([5, 7.75], "Realism: as things really look", 1),
    // A tiled floor: its sides run towards the vanishing point, and the rows of tiles get thinner with distance.
    ...[1.5, 3.25, 5, 6.75, 8.5].map((x): FigureElement => ({ kind: "segment", from: [x, 5.2], to: [r(x + (5 - x) * 0.647), 6.3], tone: "muted", step: 2 })),
    { kind: "segment", from: [3.765, 6.3], to: vp, dashed: true, tone: "muted", step: 2 },
    { kind: "segment", from: [6.235, 6.3], to: vp, dashed: true, tone: "muted", step: 2 },
    { kind: "segment", from: [1.5, 5.2], to: [8.5, 5.2], tone: "muted", step: 2 },
    { kind: "segment", from: [2.529, 5.7], to: [7.471, 5.7], tone: "muted", step: 2 },
    { kind: "segment", from: [3.25, 6.05], to: [6.75, 6.05], tone: "muted", step: 2 },
    { kind: "segment", from: [3.765, 6.3], to: [6.235, 6.3], tone: "muted", step: 2 },
    { kind: "point", at: vp, step: 2 },
    note([5, 5.2], "perspective: a flat picture looks deep", 2),
    ...artistRows.elements,
  ],
);

const fall = chain(
  [
    { label: "1453: Ottoman Turks take Constantinople", step: 1, tone: "bad" },
    { label: "Some Greek scholars move to Italy", step: 2, notes: [["humanism had begun a century earlier", 3]] },
  ],
  7.4,
);
const press = chain(
  [
    { label: "China, Japan, Korea: wooden blocks", step: 4, tone: "muted" },
    { label: "Gutenberg, Mainz: movable metal type", step: 5, plain: true },
    { label: "Bible printed in the 1450s", step: 6, tone: "good", notes: [["books spread across Europe", 6]] },
  ],
  4.2,
);
export const constantinoplePrinting = fig(
  "Two flowcharts. Above: in 1453 the Ottoman Turks take Constantinople, and some Greek scholars move to Italy, though humanism had begun a century earlier. Below: wooden-block printing in China, Japan and Korea; Gutenberg's movable metal type at Mainz; the Bible printed in the 1450s, and books spread across Europe",
  [press.bottom - 0.1, 7.5],
  [...fall.elements, { kind: "segment", from: [0.4, 4.45], to: [9.6, 4.45], dashed: true, tone: "muted" }, ...press.elements],
);

export const reformation = chainFig(
  "A flowchart: the Church sells indulgences; in 1517 Luther writes his Ninety-five Theses, posted at Wittenberg by tradition; faith alone, no need for priests; print spreads his ideas and he translates the Bible into German; his followers are the Protestants, with Zwingli in Zurich and Calvin in Geneva",
  [
    { label: "The Church sells indulgences", step: 1, tone: "bad" },
    { label: "1517: Luther's Ninety-five Theses", step: 2, notes: [["posted at Wittenberg, by tradition", 3]] },
    { label: "Faith alone; no need for priests", step: 4 },
    { label: "Print spreads it; Bible in German", step: 5 },
    { label: "Protestants", step: 6, tone: "good", notes: [["also Zwingli in Zurich, Calvin in Geneva", 6]] },
  ],
);

export const catholicReply = datedFig(
  "Events in order: in the 1530s Henry VIII makes the king head of the Church of England, and Thomas More, who refuses, is executed; then the Counter-Reformation, the Catholic Church's reply: in 1540 the Pope approves Loyola's Jesuits, who run schools and missions, and the Council of Trent, 1545 to 1563, restates Catholic teaching",
  [
    { year: "1530s", label: "Henry VIII: Church of England", step: 1, sub: "the king is its head" },
    { label: "Thomas More refuses; executed", step: 2, tone: "bad" },
    { label: "Counter-Reformation", step: 3, tone: "good", sub: "the Catholic Church's reply", gap: true },
    { year: "1540", label: "Pope approves Loyola's Jesuits", step: 4, sub: "schools and missions", subStep: 5 },
    { year: "1545 to 1563", label: "Council of Trent", step: 6, sub: "restates Catholic teaching" },
  ],
);

export const astronomy = fig(
  "Three small sky models: the old view, the Sun circling the Earth at the centre; Copernicus, the Earth circling the Sun at the centre, his book 1543; Kepler, a planet on an ellipse round the Sun. Below: Galileo's telescope and Newton's gravitation",
  [-0.15, 5.3],
  [
    { kind: "circle", centre: [1.7, 3.4], r: 1.1, tone: "muted", step: 1 },
    { kind: "point", at: [1.7, 3.4], label: "Earth", labelAt: "s", step: 1 },
    { kind: "point", at: [1.7, 4.5], label: "Sun", labelAt: "n", step: 1, tone: "bad" },
    text([1.7, 2.1], "Earth at centre", 1, "s"),
    { kind: "circle", centre: [5, 3.4], r: 1.1, tone: "muted", step: 2 },
    { kind: "point", at: [5, 3.4], label: "Sun", labelAt: "s", step: 2, tone: "bad" },
    { kind: "point", at: [5, 4.5], label: "Earth", labelAt: "n", step: 2 },
    text([5, 2.1], "Sun at centre", 2, "s"),
    note([5, 1.55], "Copernicus", 2),
    note([5, 1.05], "his book: 1543", 3),
    { kind: "ellipse", centre: [8.3, 3.4], rx: 1.25, ry: 0.75, tone: "muted", step: 4 },
    { kind: "point", at: [7.3, 3.4], label: "Sun", labelAt: "e", step: 4, tone: "bad" },
    { kind: "point", at: [9.55, 3.4], step: 4 },
    text([8.3, 2.1], "Kepler: ellipse", 4, "s"),
    text([2.2, 0.5], "Galileo: telescope", 5, "s"),
    text([7.8, 0.5], "Newton: gravitation", 6, "s"),
  ],
);

export const portugalRoute = chainFig(
  "A flowchart of Portugal's voyages: the goal, a sea route to Asia's spices; Prince Henry the Navigator sends voyages down Africa's west coast; in 1488 Dias rounds the Cape of Good Hope; in 1498 Vasco da Gama reaches Calicut; a sea route from Europe to India round Africa",
  [
    { label: "Goal: a sea route to Asia's spices", step: 1, tone: "muted" },
    { label: "Portugal: Prince Henry the Navigator", step: 2, notes: [["voyages down Africa's west coast", 2]] },
    { label: "1488: Dias rounds the Cape of Good Hope", step: 3 },
    { label: "1498: Vasco da Gama reaches Calicut", step: 4 },
    { label: "Sea route: Europe to India round Africa", step: 5, tone: "good" },
  ],
);

const west = chain(
  [
    { label: "1492: Columbus sails west for Spain", step: 1 },
    { label: "Caribbean islands: he thinks it is Asia", step: 2 },
    { label: "Vespucci: a new world, not Asia", step: 4 },
    { label: "1507 map: these lands named America", step: 5, tone: "good" },
  ],
  7.9,
);
export const spainWest = fig(
  "A flowchart: in 1492 Columbus sails west for Spain; he reaches Caribbean islands and thinks it is Asia; Vespucci describes a new world, not Asia; a map of 1507 names these lands America. Below, the Treaty of Tordesillas, 1494: a line with Spain to the west and Portugal to the east",
  [-0.15, 8.0],
  [
    ...west.elements,
    text([5, 1.95], "Treaty of Tordesillas, 1494", 3),
    { kind: "segment", from: [5, 0.0], to: [5, 1.65], dashed: true, step: 3 },
    box([2.7, 0.8], "Spain: west", 3),
    box([7.3, 0.8], "Portugal: east", 3),
  ],
);

export const roundTheWorld = datedFig(
  "Events in order: in 1519 Magellan sails west for Spain; in 1521 he is killed in the Philippines, after crossing the Pacific; in 1522 Elcano brings one ship home, the first voyage round the world. Then the conquistadors in the Americas: Cortes conquers the Aztecs of Mexico, 1519 to 1521, and Pizarro the Incas of Peru in the 1530s",
  [
    { year: "1519", label: "Magellan sails west for Spain", step: 1 },
    { year: "1521", label: "Killed in the Philippines", step: 2, tone: "bad", sub: "after crossing the Pacific" },
    { year: "1522", label: "Elcano brings one ship home", step: 3, tone: "good", sub: "first voyage round the world" },
    { label: "Conquistadors in the Americas", step: 4, tone: "muted", gap: true },
    { year: "1519 to 1521", label: "Cortes: the Aztecs of Mexico", step: 5 },
    { year: "1530s", label: "Pizarro: the Incas of Peru", step: 6 },
  ],
);

export const renaissanceWorked = match(
  "Four works on the left, each with an arrow to its maker: the Divine Comedy to Dante, The Prince to Machiavelli, Utopia to Thomas More, the Sistine Chapel ceiling to Michelangelo",
  [
    ["Divine Comedy", "Dante"],
    ["The Prince", "Machiavelli"],
    ["Utopia", "Thomas More"],
    ["Sistine Chapel ceiling", "Michelangelo"],
  ],
  5.2,
  3.2,
);

// ---- C02 The American and French Revolutions ---------------------------------------------------------------

const L = 2.5;
const R = 7.5;
export const revolutionsIdea = fig(
  "A flowchart: the Enlightenment's idea of rights no king may take leads to two revolutions. Thirteen colonies: taxed without a vote, then independence, 1776. France: debt and unfair taxes, the revolution of 1789, the Jacobins' Terror, then Napoleon as emperor",
  [0.05, 6.75],
  [
    box([5, 6.2], "Enlightenment: rights no king may take", 1),
    arrow([3.2, 5.78], [2.5, 5.45], 2),
    arrow([6.8, 5.78], [7.5, 5.45], 4),
    text([L, 4.75], "Thirteen colonies", 2),
    text([R, 4.75], "France", 4),
    box([L, 4.0], "Taxed without a vote", 2, undefined, 4.6),
    arrow([L, 3.6], [L, 3.25], 3),
    box([L, 2.85], "Independence, 1776", 3, "good", 4.6),
    box([R, 4.0], "Debt, unfair taxes", 4, undefined, 4.6),
    arrow([R, 3.6], [R, 3.25], 4),
    box([R, 2.85], "Revolution, 1789", 4, undefined, 4.6),
    arrow([R, 2.45], [R, 2.1], 5),
    box([R, 1.7], "Jacobins' Terror", 5, "bad", 4.6),
    arrow([R, 1.3], [R, 0.95], 6),
    box([R, 0.55], "Napoleon: emperor", 6, undefined, 4.6),
  ],
);

const thinkers = pairs(
  [
    { key: "England, 1689", value: "Bill of Rights limits king", step: 2 },
    { key: "Locke", value: "no divine right of kings", step: 3 },
    { key: "Montesquieu", value: "split power in three", step: 4 },
    { key: "Rousseau", value: "The Social Contract", step: 5 },
    { value: "rests on the general will", step: 5 },
    { key: "Voltaire", value: "freedom of religion, speech", step: 6 },
  ],
  5.85,
  3.4,
);
export const enlightenment = fig(
  "Under the words 'Reason questions kings and the Church', a table: England, 1689, the Bill of Rights limits the king; Locke, no divine right of kings; Montesquieu, power split in three; Rousseau, The Social Contract, resting on the general will; Voltaire, freedom of religion and speech",
  [thinkers.bottom, 6.6],
  [text([5, 5.95], "Reason questions kings and the Church", 1), ...thinkers.elements],
);

export const coloniesProtest = chainFig(
  "A flowchart: Britain's thirteen colonies on the east coast; the Stamp Act of 1765 taxes printed papers; 'No taxation without representation'; a boycott of British goods; the Boston Tea Party, 1773; the First Continental Congress, 1774",
  [
    { label: "Britain's thirteen colonies, east coast", step: 1, tone: "muted" },
    { label: "1765: Stamp Act taxes printed papers", step: 2, tone: "bad" },
    { label: "No taxation without representation", step: 3 },
    { label: "Boycott: refuse British goods", step: 4 },
    { label: "1773: Boston Tea Party", step: 5 },
    { label: "1774: First Continental Congress", step: 6 },
  ],
);

const declared = chain(
  [
    { label: "1775: fighting with Britain begins", step: 1, tone: "bad" },
    { label: "Washington commands the army", step: 2 },
    { label: "4 July 1776: Declaration of Independence", step: 3, tone: "good", notes: [["adopted at Philadelphia", 3], ["drafted mostly by Thomas Jefferson", 4]] },
  ],
  6.0,
);
export const independenceDeclared = fig(
  "A flowchart: fighting with Britain begins in 1775; Washington commands the colonists' army; on 4 July 1776 the Declaration of Independence is adopted at Philadelphia, drafted mostly by Thomas Jefferson; it says all men are created equal",
  [declared.bottom - 0.75, 6.1],
  [...declared.elements, note([5, declared.bottom + 0.05], "all men are created equal", 5, "good")],
);

const won = dated(
  [
    { year: "1778", label: "France joins the colonists' side", step: 1 },
    { year: "1783", label: "Treaty of Paris: USA recognised", step: 2, tone: "good" },
    { year: "1787", label: "Constitution written at Philadelphia", step: 3 },
    { year: "1789", label: "Washington, first President", step: 5 },
  ],
  4.6,
);
export const independenceWon = fig(
  "Events in order: France joins the colonists in 1778; the Treaty of Paris, 1783, recognises the USA; the Constitution is written at Philadelphia in 1787; Washington becomes the first President in 1789. Below, the Constitution divides power, as Montesquieu proposed, among Congress, the President and the courts",
  [-0.5, 4.7],
  [
    ...won.elements,
    text([5, 0.55], "Power divided, as Montesquieu proposed", 4),
    box([1.8, 0], "Congress", 4, undefined, 2.8),
    box([5, 0], "President", 4, undefined, 2.8),
    box([8.2, 0], "Courts", 4, undefined, 2.8),
  ],
);

export const estates = fig(
  "A stepped pyramid of French society under Louis XVI, king from 1774: the First Estate, the clergy, at the top; the Second, the nobility; the Third, everyone else, at the bottom and the great majority. A bracket marks that the first two pay no taxes; the Third pays the taille and tithes. Below: France's debt grows by over a billion livres",
  [0.35, 6.1],
  [
    box([5, 5.6], "Louis XVI, king from 1774", 1, "muted"),
    box([3.4, 4.4], "First: clergy", 2, undefined, 3.2, 0.8),
    box([3.4, 3.5], "Second: nobility", 2, undefined, 4.6, 0.8),
    box([3.4, 2.6], "Third: everyone else", 2, undefined, 6.4, 0.8),
    text([6.7, 2.6], "most people", 3, "e"),
    { kind: "segment", from: [5.85, 4.75], to: [6.0, 4.75], step: 4, tone: "good" },
    { kind: "segment", from: [6.0, 4.75], to: [6.0, 3.15], step: 4, tone: "good" },
    { kind: "segment", from: [5.85, 3.15], to: [6.0, 3.15], step: 4, tone: "good" },
    text([6.05, 3.95], "pay no taxes", 4, "e", "good"),
    note([3.4, 2.2], "pays the taille and tithes", 5, "bad"),
    text([5, 1.2], "Debt grows by over a billion livres", 6, "s", "bad"),
  ],
);

export const revolution1789 = datedFig(
  "Events of 1789 in order: in May the Estates-General meets at Versailles, and the Third Estate asks for a vote per member; the Tennis Court Oath of the National Assembly; on 14 July a crowd storms the Bastille; in August the Rights of Man and Citizen: liberty, equality and free speech",
  [
    { year: "May 1789", label: "Estates-General at Versailles", step: 1, sub: "Third Estate: a vote per member", subStep: 2 },
    { label: "Tennis Court Oath", step: 3, sub: "the National Assembly" },
    { year: "14 July 1789", label: "Crowd storms the Bastille", step: 4, tone: "bad" },
    { year: "August 1789", label: "Rights of Man and Citizen", step: 5, tone: "good", sub: "liberty, equality, free speech", subStep: 6 },
  ],
);

export const monarchyToRepublic = datedFig(
  "Events in order: in 1791 a constitutional monarchy, where only men over 25 who paid tax could vote; in 1791 Olympe de Gouges's Rights of Woman: the nation is woman and man; in September 1792 France becomes a republic; in January 1793 Louis XVI is executed",
  [
    { year: "1791", label: "Constitutional monarchy", step: 1, sub: "men over 25 who paid tax vote", subStep: 2 },
    { year: "1791", label: "de Gouges: Rights of Woman", step: 3, sub: "the nation: woman and man", subStep: 4 },
    { year: "September 1792", label: "France becomes a republic", step: 6, tone: "good" },
    { year: "January 1793", label: "Louis XVI executed", step: 6, tone: "bad" },
  ],
);

export const jacobinsTerror = chainFig(
  "A flowchart: the Jacobins, from the less prosperous, called sans-culottes for having no knee breeches; the Reign of Terror, 1793 to 1794, led by Robespierre; enemies tried and the guilty guillotined; in 1793 women's clubs closed and Olympe de Gouges executed; in July 1794 Robespierre guillotined",
  [
    { label: "Jacobins: the less prosperous", step: 1, notes: [["sans-culottes: no knee breeches", 2]] },
    { label: "Reign of Terror, 1793 to 1794", step: 3, tone: "bad", notes: [["led by Maximilian Robespierre", 3]] },
    { label: "Enemies tried; the guilty guillotined", step: 4, tone: "bad" },
    { label: "1793: women's clubs closed", step: 5, notes: [["Olympe de Gouges executed", 5]] },
    { label: "July 1794: Robespierre guillotined", step: 6, tone: "bad" },
  ],
);

export const napoleon = datedFig(
  "Events in order: a Directory of five rules France from 1795; Napoleon Bonaparte seizes power in 1799 and crowns himself emperor in 1804; his Civil Code of 1804 sets equality before the law, secures property and ends serfdom; his armies carry his laws across Europe; he is defeated at Waterloo in 1815",
  [
    { year: "1795", label: "Directory of five rules France", step: 1 },
    { year: "1799", label: "Napoleon Bonaparte seizes power", step: 2 },
    { year: "1804", label: "He crowns himself emperor", step: 2 },
    { year: "1804", label: "Civil Code: equality before the law", step: 3, tone: "good", sub: "property secured; serfdom ended", subStep: 4 },
    { label: "Armies carry his laws across Europe", step: 5 },
    { year: "1815", label: "Defeated at Waterloo", step: 6, tone: "bad" },
  ],
);

export const afterNapoleon = datedFig(
  "Events in order: the Congress of Vienna restores the Bourbons in 1815; revolutions across Europe in 1848; Mazzini, Cavour and Garibaldi drive Italy's unification, and Victor Emmanuel II becomes king of Italy in 1861; Bismarck's Prussia wins three wars, with Denmark, Austria and France, and William I is proclaimed German Emperor in 1871",
  [
    { year: "1815", label: "Congress of Vienna: Bourbons restored", step: 1 },
    { year: "1848", label: "Revolutions across Europe", step: 2, tone: "bad" },
    { label: "Italy: Mazzini, Cavour, Garibaldi", step: 3 },
    { year: "1861", label: "Victor Emmanuel II, king of Italy", step: 4, tone: "good" },
    { label: "Bismarck's Prussia wins three wars", step: 5, sub: "Denmark, Austria, France" },
    { year: "1871", label: "William I proclaimed German Emperor", step: 6, tone: "good" },
  ],
);

export const revolutionsWorked = datedFig(
  "The four events in order down a line: (c) independence declared, 4 July 1776; (b) the Bastille stormed, 14 July 1789; (d) France a republic, September 1792; (a) Napoleon emperor, 1804",
  [
    { year: "4 July 1776", label: "(c) Independence declared", step: 1 },
    { year: "14 July 1789", label: "(b) Bastille stormed", step: 2 },
    { year: "September 1792", label: "(d) France a republic", step: 3 },
    { year: "1804", label: "(a) Napoleon emperor", step: 4 },
  ],
);

// ---- C03 The Industrial Revolution ----------------------------------------------------------------------------

export const industrialIdea = chainFig(
  "A flowchart: hand spinning and weaving at home; water and steam machines in factories; the Industrial Revolution, from about 1780, helped by coal, iron, banks, markets and workers; canals, then railways, move goods; towns grow and workers organise",
  [
    { label: "Hand spinning and weaving at home", step: 1, tone: "muted" },
    { label: "Water and steam machines in factories", step: 2 },
    { label: "Industrial Revolution, from about 1780", step: 3, tone: "good", notes: [["coal, iron, banks, markets, workers", 4]] },
    { label: "Canals, then railways, move goods", step: 5 },
    { label: "Towns grow; workers organise", step: 6 },
  ],
);

export const namingChange = datedFig(
  "Under the words 'From hand tools to factory machines', dates in order: 1760 to 1820, Toynbee's dates for the change; 1780 to 1850, the main changes in Britain; 1837, Blanqui uses the term; 1884, Toynbee's Lectures printed",
  [
    { year: "1760 to 1820", label: "Toynbee's dates for the change", step: 4 },
    { year: "1780 to 1850", label: "Main changes in Britain", step: 2, tone: "good" },
    { year: "1837", label: "Blanqui uses the term", step: 6 },
    { year: "1884", label: "Toynbee's Lectures printed", step: 5 },
  ],
  ["From hand tools to factory machines", 1],
);

const causes: [string, number][] = [
  ["Politically stable", 1],
  ["Enclosures, new farming", 2],
  ["Small farmers lose land", 3],
  ["Bank of England, 1694", 5],
  ["Colonies: cotton, markets", 6],
];
export const whyBritain = fig(
  "Five causes, each with an arrow into a tall box, 'Britain first': political stability; enclosures and new farming; small farmers who lose their land; the Bank of England, 1694; colonies that supply cotton and buy goods",
  [0.05, 5.2],
  [
    box([8.45, 2.6], "Britain first", undefined, "good", 3.0, 4.7),
    ...causes.flatMap(([label, step], i): FigureElement[] => {
      const y = r(4.6 - i);
      return [box([3.15, y], label, step, undefined, 5.9, 0.7), arrow([6.15, y], [6.9, y], step)];
    }),
  ],
);

export const coalIron = chainFig(
  "A flowchart: plenty of coal and iron ore; coke, coal with its impurities driven off; in 1709 Darby smelts iron with coke, replacing charcoal from scarce wood; in the 1780s Cort's puddling furnace; the rolling mill presses iron into bars and sheets",
  [
    { label: "Plenty of coal and iron ore", step: 1, tone: "muted" },
    { label: "Coke: coal with impurities driven off", step: 2 },
    { label: "1709: Darby smelts iron with coke", step: 3, tone: "good", notes: [["replacing charcoal from scarce wood", 4]] },
    { label: "1780s: Cort's puddling furnace", step: 5 },
    { label: "Rolling mill: iron bars and sheets", step: 6 },
  ],
);

export const cottonMachines = datedFig(
  "The cotton machines in order: Kay's flying shuttle, 1733, wider cloth woven faster; Hargreaves's spinning jenny, around 1765, one worker spinning many threads; Arkwright's water frame, 1769, water power and strong thread; Crompton's mule, 1779, jenny and water frame combined; Cartwright's power loom, 1780s, weaving by machine; Whitney's cotton gin in the USA, 1793, seeds out of raw cotton",
  [
    { year: "1733", label: "Kay: flying shuttle", step: 1, sub: "wider cloth, woven faster" },
    { year: "around 1765", label: "Hargreaves: spinning jenny", step: 2, sub: "one worker, many threads" },
    { year: "1769", label: "Arkwright: water frame", step: 3, sub: "water power, strong thread" },
    { year: "1779", label: "Crompton: mule", step: 4, sub: "jenny and water frame combined" },
    { year: "1780s", label: "Cartwright: power loom", step: 5, sub: "weaving by machine" },
    { year: "1793", label: "Whitney: cotton gin, USA", step: 6, sub: "seeds out of raw cotton" },
  ],
);

export const steamPower = datedFig(
  "Steam power in order: Savery's Miner's Friend, 1698, pumps water out of mines; Newcomen's engine, 1712, still mainly a mine pump; Watt's first patent, 1769; Watt and Boulton partners from 1775; then a prime mover, power for machines, so factories need not be by rivers",
  [
    { year: "1698", label: "Savery's Miner's Friend", step: 1, sub: "pumps water out of mines" },
    { year: "1712", label: "Newcomen's engine", step: 2, sub: "still mainly a mine pump" },
    { year: "1769", label: "Watt's first patent", step: 3 },
    { year: "1775", label: "Watt and Boulton, partners", step: 4 },
    { label: "Prime mover: power for machines", step: 5, tone: "good" },
    { label: "Factories need not be by rivers", step: 6, tone: "good" },
  ],
);

export const canalsRailways = datedFig(
  "Canals and railways in order: the Bridgewater Canal, 1761, coal to Manchester; Trevithick's locomotive in Wales, 1804; Stephenson's first engine, the Blücher, 1814; the Stockton–Darlington line, 1825, the first public steam railway; the Rocket of George and Robert Stephenson wins the trials, 1829; the Liverpool–Manchester line, 1830",
  [
    { year: "1761", label: "Bridgewater Canal: coal to Manchester", step: 1 },
    { year: "1804", label: "Trevithick's locomotive, Wales", step: 2 },
    { year: "1814", label: "Stephenson's first engine, Blücher", step: 6, tone: "muted" },
    { year: "1825", label: "Stockton–Darlington line opens", step: 3, sub: "first public steam railway" },
    { year: "1829", label: "The Rocket wins the trials", step: 5, tone: "good", sub: "George and Robert Stephenson" },
    { year: "1830", label: "Liverpool–Manchester line opens", step: 4 },
  ],
);

export const factoriesTowns = chainFig(
  "A flowchart: a factory, machines under one roof; towns like Manchester grow fast, with crowded, unhealthy housing; women and children work long hours for low pay; the Factory Act, 1833: children under nine only in silk factories, hours limited and inspectors set up; the Mines Act, 1842: no women or young boys underground",
  [
    { label: "Factory: machines under one roof", step: 1 },
    { label: "Towns like Manchester grow fast", step: 2, notes: [["crowded, unhealthy housing", 2]] },
    { label: "Women, children: long hours, low pay", step: 3, tone: "bad" },
    { label: "Factory Act, 1833", step: 4, tone: "good", notes: [["under nine: silk factories only", 4], ["hours limited; inspectors set up", 5]] },
    { label: "Mines Act, 1842", step: 6, tone: "good", notes: [["no women or young boys underground", 6]] },
  ],
);

export const workersOrganise = datedFig(
  "Under the words 'Trade union: workers bargain together', events in order: the Combination Acts of 1799 and 1800 ban unions; from 1811 Luddism: Luddites break machines and demand wages and work; in 1824 the ban on unions is repealed; in 1838 the Chartists' People's Charter asks votes for men over 21 and a secret ballot",
  [
    { year: "1799, 1800", label: "Combination Acts ban unions", step: 5, tone: "bad" },
    { year: "1811", label: "Luddism begins", step: 1, sub: "break machines; demand wages, work", subStep: 2 },
    { year: "1824", label: "Ban on unions repealed", step: 5, tone: "good" },
    { year: "1838", label: "Chartists' People's Charter", step: 6, sub: "men over 21 vote; secret ballot" },
  ],
  ["Trade union: workers bargain together", 4],
);

const socialists = pairs(
  [
    { key: "Robert Owen", value: "New Lanark: model community", step: 3 },
    { value: "New Harmony, Indiana, USA", step: 4 },
    { key: "Saint-Simon", value: "industry planned for all", step: 5 },
    { key: "Louis Blanc", value: "state backs cooperatives", step: 6 },
  ],
  4.55,
  3.2,
);
export const marketsSocialists = fig(
  "Two answers side by side: Adam Smith, 1776, laissez-faire; the socialists, factories owned by society. Below, a table of socialists: Robert Owen, New Lanark as a model community and New Harmony in Indiana, USA; Saint-Simon, industry planned for all; Louis Blanc, cooperatives backed by the state",
  [socialists.bottom, 6.3],
  [
    box([2.5, 5.8], "Adam Smith, 1776", 1, undefined, 4.4),
    note([2.5, 5.35], "laissez-faire", 1),
    box([7.5, 5.8], "Socialists", 2, "good", 4.4),
    note([7.5, 5.35], "society owns factories", 2),
    ...socialists.elements,
  ],
);

const marx = dated(
  [
    { year: "1845", label: "Engels: Condition of the Working Class", step: 2 },
    { year: "1848", label: "Marx and Engels: Communist Manifesto", step: 3, tone: "good" },
    { year: "1867", label: "Marx: Das Kapital, volume one", step: 4 },
    { year: "1868", label: "Meiji Restoration in Japan", step: 5, sub: "industry spreads: Germany, USA, Japan" },
  ],
  6.4,
);
export const marxSpread = fig(
  "Under the words 'Capitalism: owners hire workers for wages', events in order: Engels's Condition of the Working Class, 1845; Marx and Engels's Communist Manifesto, 1848; Marx's Das Kapital, volume one, 1867; the Meiji Restoration in Japan, 1868, as industry spreads to Germany, the USA and Japan. Below: a second wave of chemicals, electricity and steel",
  [marx.bottom - 0.6, 7.05],
  [
    text([5, 6.55], "Capitalism: owners hire workers for wages", 1),
    ...marx.elements,
    text([5, marx.bottom], "Second wave: chemicals, electricity, steel", 6, "s", "good"),
  ],
);

export const industrialWorked = match(
  "Four things on the left, each with an arrow to the person behind it: the spinning mule to Samuel Crompton, the power loom to Edmund Cartwright, the Rocket locomotive to George Stephenson, The Communist Manifesto to Marx and Engels",
  [
    ["spinning mule", "Samuel Crompton"],
    ["power loom", "Edmund Cartwright"],
    ["Rocket locomotive", "George Stephenson"],
    ["Communist Manifesto", "Marx and Engels"],
  ],
  4.5,
  4.3,
);

// ---- C04 Wars and revolutions of the twentieth century ---------------------------------------------------------

export const twentiethIdea = datedFig(
  "Events in order: the First World War, 1914 to 1918; Lenin's Bolsheviks take power in Russia, 1917; the Treaty of Versailles, 1919; the League of Nations begins, 1920; Mussolini rules Italy, 1922; Hitler is made Chancellor of Germany, 1933; the Second World War, 1939 to 1945; the United Nations, 1945; the USSR breaks up and the Cold War ends, 1991",
  [
    { year: "1914 to 1918", label: "First World War", step: 1, tone: "bad" },
    { year: "1917", label: "Lenin's Bolsheviks take power", step: 3 },
    { year: "1919", label: "Treaty of Versailles", step: 2 },
    { year: "1920", label: "League of Nations begins", step: 2 },
    { year: "1922", label: "Mussolini rules Italy", step: 4 },
    { year: "1933", label: "Hitler made Chancellor", step: 4 },
    { year: "1939 to 1945", label: "Second World War", step: 1, tone: "bad" },
    { year: "1945", label: "United Nations set up", step: 5, tone: "good" },
    { year: "1991", label: "USSR breaks up; Cold War ends", step: 6 },
  ],
);

export const firstWorldWar = fig(
  "The First World War, 1914 to 1918: the assassination at Sarajevo in June 1914, with arrows to two alliances: the Triple Entente of Britain, France and Russia, and the Triple Alliance of Germany, Austria-Hungary and Italy. An arrow takes Italy over to the Entente side in 1915. Below: the USA joins in 1917, and the armistice comes in November 1918",
  [0.8, 8.7],
  [
    text([5, 8.0], "First World War, 1914 to 1918", 1),
    box([5, 7.2], "June 1914: assassination at Sarajevo", 3, "bad"),
    arrow([3.4, 6.79], [2.7, 6.3], 4),
    arrow([6.6, 6.79], [7.3, 6.3], 4),
    box([L, 5.85], "Triple Entente", 2, "good", 3.6),
    box([R, 5.85], "Triple Alliance", 2, undefined, 3.6),
    ...["Britain", "France", "Russia"].map((c, i) => box([L, r(4.95 - i * 0.8)], c, 2, "good", 3.6, 0.62)),
    ...["Germany", "Austria-Hungary", "Italy"].map((c, i) => box([R, r(4.95 - i * 0.8)], c, 2, undefined, 3.6, 0.62)),
    arrow([6.0, 3.0], [4.05, 2.4], 5),
    box([L, 2.35], "Italy, 1915", 5, "good", 3.0, 0.62),
    text([5, 1.5], "USA joins 1917; armistice November 1918", 6, "s"),
  ],
);

export const peace1919 = fig(
  "A flowchart: Wilson's Fourteen Points, 1918; the Treaty of Versailles, 1919, which took Germany's colonies, limited its army, blamed it for the war and made it pay reparations; the League of Nations at Geneva, 1920, which the USA never joined. Below: Europe turned from creditors to debtors",
  [0.3, 7.1],
  [
    box([5, 6.6], "1918: Wilson's Fourteen Points", 1),
    arrow([5, 6.2], [5, 5.82], 2),
    box([5, 5.4], "1919: Treaty of Versailles", 2),
    arrow([3.6, 4.98], [2.8, 4.55], 2),
    arrow([6.4, 4.98], [7.2, 4.55], 2),
    box([2.6, 4.1], "Colonies taken", 2, undefined, 4.4),
    box([7.4, 4.1], "Army limited", 2, undefined, 4.4),
    box([2.6, 3.2], "Blamed for the war", 2, undefined, 4.4),
    box([7.4, 3.2], "Reparations to pay", 3, "bad", 4.4),
    arrow([5, 2.75], [5, 2.32], 4),
    box([5, 1.9], "1920: League of Nations, Geneva", 4, "good"),
    note([5, 1.45], "the USA never joins", 5),
    note([5, 0.95], "Europe: from creditors to debtors", 6),
  ],
);

export const russiaBefore = fig(
  "Tsar Nicholas II, an autocrat, at the top; the Social Democratic Workers Party splits into Lenin's Bolsheviks, a disciplined party, and the Mensheviks, open to all. Below, a flowchart: Bloody Sunday, January 1905; the 1905 Revolution, when the Union of Unions demands an assembly; an elected Duma, but the Tsar keeps his power",
  [0.35, 7.9],
  [
    box([5, 7.4], "Tsar Nicholas II: an autocrat", 1, "muted"),
    text([5, 6.25], "Social Democratic Workers Party splits", 2),
    box([2.6, 5.6], "Bolsheviks: Lenin", 2, undefined, 4.4),
    note([2.6, 5.15], "a disciplined party", 2),
    box([7.4, 5.6], "Mensheviks", 3, undefined, 4.4),
    note([7.4, 5.15], "open to all", 3),
    box([5, 3.9], "January 1905: Bloody Sunday", 4, "bad"),
    arrow([5, 3.5], [5, 3.12], 5),
    box([5, 2.7], "1905 Revolution", 5),
    note([5, 2.25], "Union of Unions demands an assembly", 5),
    arrow([5, 1.65], [5, 1.27], 6),
    box([5, 0.85], "Duma elected; Tsar keeps power", 6),
  ],
);

export const revolutions1917 = chainFig(
  "A flowchart of 1917: in February strikes and mutinies over food shortages and war losses; a Provisional Government replaces the Tsar, stays in the war, and is headed by Kerensky from July; in April Lenin's April Theses: end the war, land, nationalised banks; the slogan Peace, Land, Bread; the October Revolution, which the Bolsheviks win",
  [
    { label: "February 1917: strikes and mutinies", step: 1, tone: "bad", notes: [["food shortages, war losses", 1]] },
    { label: "Provisional Government replaces Tsar", step: 2, notes: [["stays in the war; Kerensky from July", 3]] },
    { label: "April: Lenin's April Theses", step: 4, notes: [["end the war, land, nationalised banks", 4]] },
    { label: "Slogan: Peace, Land, Bread", step: 5, tone: "muted" },
    { label: "October Revolution: Bolsheviks win", step: 6, tone: "good" },
  ],
);

export const sovietUnion = datedFig(
  "Events in order: the Treaty of Brest-Litovsk, 1918, peace with Germany; the Red Army wins the civil war by the early 1920s; the New Economic Policy, 1921, lets peasants sell surplus grain; the USSR formed, 1922; Lenin dies and Stalin rises, 1924; from the late 1920s Five-Year Plans and the collectivisation of farms",
  [
    { year: "1918", label: "Treaty of Brest-Litovsk", step: 1, sub: "peace with Germany" },
    { year: "early 1920s", label: "Red Army wins the civil war", step: 2 },
    { year: "1921", label: "New Economic Policy", step: 3, sub: "peasants may sell surplus grain" },
    { year: "1922", label: "USSR formed", step: 4, tone: "good" },
    { year: "1924", label: "Lenin dies; Stalin rises", step: 5 },
    { year: "late 1920s", label: "Five-Year Plans begin", step: 6, sub: "collectivisation of farms" },
  ],
);

export const depressionDictators = datedFig(
  "Under the words 'Fascism: one leader, one party', events in order: Mussolini's March on Rome, 1922, and he becomes Italy's prime minister; the Wall Street crash and the Great Depression, 1929, answered in the USA by Roosevelt's New Deal; the Weimar Republic weakened by reparations, prices and the Depression; Hitler made Chancellor, January 1933; the Enabling Act, March 1933, lets him rule by decree",
  [
    { year: "1922", label: "Mussolini's March on Rome", step: 3, sub: "becomes Italy's prime minister" },
    { year: "1929", label: "Wall Street crash; Depression", step: 1, tone: "bad", sub: "USA: Roosevelt's New Deal" },
    { label: "Weimar Republic weakened", step: 4, sub: "reparations, prices, Depression" },
    { year: "January 1933", label: "Hitler made Chancellor", step: 5, tone: "bad" },
    { year: "March 1933", label: "Enabling Act: rule by decree", step: 6, tone: "bad" },
  ],
  ["Fascism: one leader, one party", 2],
);

const ww2 = dated(
  [
    { year: "1935", label: "Nuremberg Laws against Jews", step: 6, tone: "bad", sub: "then the Holocaust" },
    { year: "September 1939", label: "Germany invades Poland", step: 1, tone: "bad" },
    { year: "June 1941", label: "Germany attacks the USSR", step: 3 },
    { year: "December 1941", label: "Pearl Harbor: the USA joins", step: 3 },
    { year: "June 1944", label: "D-Day: landings in Normandy", step: 4, tone: "good" },
    { year: "May 1945", label: "Germany surrenders", step: 5 },
    { year: "August 1945", label: "Japan surrenders", step: 5, sub: "after the atomic bombs" },
  ],
  7.35,
);
export const secondWorldWar = fig(
  "The two sides: the Axis, Germany, Italy and Japan, and the Allies, Britain, the USSR and the USA. Below, events in order: the Nuremberg Laws against Jews, 1935, then the Holocaust; Germany invades Poland, September 1939; Germany attacks the USSR, June 1941; Pearl Harbor brings in the USA, December 1941; D-Day in Normandy, June 1944; Germany surrenders, May 1945; Japan surrenders after the atomic bombs, August 1945",
  [ww2.bottom, 9.0],
  [
    box([L, 8.55], "Axis", 2, "bad", 2.4),
    note([L, 8.1], "Germany, Italy, Japan", 2),
    box([R, 8.55], "Allies", 2, "good", 2.4),
    note([R, 8.1], "Britain, USSR, USA", 2),
    ...ww2.elements,
  ],
);

export const institutions = fig(
  "A flowchart: the Bretton Woods conference, USA, July 1944, sets up the IMF and the World Bank; currencies pegged to the US dollar and the dollar to gold, fixed exchange rates; the UN Charter signed at San Francisco, June 1945; the UN begins on 24 October 1945, in place of the League of Nations",
  [0.4, 7.9],
  [
    box([5, 7.4], "July 1944: Bretton Woods, USA", 1),
    arrow([4.0, 7.0], [3.4, 6.52], 2),
    arrow([6.0, 7.0], [6.6, 6.52], 2),
    box([3.0, 6.1], "IMF", 2, undefined, 2.2),
    box([7.0, 6.1], "World Bank", 2, undefined, 3.0),
    box([1.6, 4.75], "Currencies", 3, undefined, 2.8),
    arrow([3.05, 4.75], [3.65, 4.75], 3),
    box([5, 4.75], "US dollar", 3, undefined, 2.6),
    arrow([6.35, 4.75], [7.15, 4.75], 3),
    box([8.4, 4.75], "Gold", 3, "good", 2.4),
    note([5, 4.3], "pegged: fixed exchange rates", 3),
    box([5, 2.75], "June 1945: UN Charter, San Francisco", 4),
    arrow([5, 2.35], [5, 1.97], 5),
    box([5, 1.55], "24 October 1945: UN begins", 5, "good"),
    note([5, 1.1], "in place of the League of Nations", 5),
  ],
);

export const coldWar = fig(
  "Two sides of the Cold War, rivals without a direct war. Under the USA: the Truman Doctrine, 1947, containment; the Marshall Plan, aid for Western Europe; NATO, 1949. Under the USSR: the Berlin Wall, 1961, built by East Germany; the Warsaw Pact, 1955. Between them at the bottom: the Korean War, 1950 to 1953, and the Cuban Missile Crisis, 1962",
  [-0.25, 7.7],
  [
    text([5, 7.0], "Rivals without a direct war", 1),
    box([L, 6.3], "USA", 1, undefined, 2.2),
    box([R, 6.3], "USSR", 1, "bad", 2.2),
    box([L, 5.1], "Truman Doctrine, 1947", 2, undefined, 4.8),
    note([L, 4.65], "containment", 2),
    box([L, 3.6], "Marshall Plan", 3, undefined, 3.6),
    note([L, 3.15], "aid for Western Europe", 3),
    box([L, 2.1], "NATO, 1949", 4, undefined, 3.2),
    box([R, 2.1], "Warsaw Pact, 1955", 4, "bad", 4.4),
    box([R, 4.35], "Berlin Wall, 1961", 6, "bad", 4.4),
    note([R, 3.9], "built by East Germany", 6),
    box([5, 0.9], "Korean War; Cuban Missile Crisis", 5, "bad"),
    note([5, 0.45], "1950 to 1953; 1962", 5),
  ],
);

export const newMap = datedFig(
  "Events in order: India independent, 1947; the Non-Aligned Movement; the People's Republic of China, 1 October 1949; Algeria free from France, 1962; Gorbachev leads the USSR from 1985, with glasnost and perestroika; the Berlin Wall falls, 9 November 1989; Germany reunited, October 1990; the USSR dissolved, December 1991, and the Cold War ends",
  [
    { year: "1947", label: "India independent", step: 1, tone: "good" },
    { label: "Non-Aligned Movement", step: 2 },
    { year: "1 October 1949", label: "People's Republic of China", step: 3 },
    { year: "1962", label: "Algeria free from France", step: 1, tone: "good" },
    { year: "1985", label: "Gorbachev leads the USSR", step: 4, sub: "glasnost and perestroika" },
    { year: "9 November 1989", label: "Berlin Wall falls", step: 5, tone: "good" },
    { year: "October 1990", label: "Germany reunited", step: 5 },
    { year: "December 1991", label: "USSR dissolved", step: 6, tone: "bad", sub: "the Cold War ends" },
  ],
);

export const twentiethWorked = datedFig(
  "The four events in order down a line: (b) Germany invades Poland, 1 September 1939; (d) Pearl Harbor bombed, December 1941; (a) D-Day in Normandy, June 1944; (c) Hiroshima and Nagasaki, August 1945",
  [
    { year: "1 September 1939", label: "(b) Germany invades Poland", step: 1 },
    { year: "December 1941", label: "(d) Pearl Harbor bombed", step: 2 },
    { year: "June 1944", label: "(a) D-Day, Normandy", step: 3 },
    { year: "August 1945", label: "(c) Hiroshima, Nagasaki", step: 4 },
  ],
);
