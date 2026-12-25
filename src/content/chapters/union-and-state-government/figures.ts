import type { Figure, FigureElement, Pt } from "../../types.ts";

/**
 * Figures for Union and State Government: flowcharts of procedures (a bill's journey, impeachment, removal),
 * the organs of the Centre and the states, and comparison tables. Every fact is from the lesson's own text.
 * Steps match the points of the slide each figure sits on (idea slide: the intuition points).
 */

type Tone = FigureElement["tone"];
const opt = (step?: number, tone?: Tone) => ({ ...(step && { step }), ...(tone && { tone }) });
const fig = (alt: string, h: number, elements: FigureElement[]): Figure => ({ alt, axes: "none", view: { x: [0, 10], y: [0, h] }, elements });
const box = (at: Pt, w: number, label: string, step?: number, tone?: Tone, h = 0.75): FigureElement => ({ kind: "box", at, w, h, label, ...opt(step, tone) });
/** Text centred on `at`. */
const text = (at: Pt, label: string, step?: number, tone?: Tone): FigureElement => ({ kind: "label", at: [at[0], at[1] + 0.31], label, labelAt: "s", ...opt(step, tone) });
const note = (at: Pt, label: string, step?: number): FigureElement => text(at, label, step, "muted");
/** Text beside a point, vertically centred on it: "e" starts just right of it, "w" ends just left of it. */
const side = (at: Pt, label: string, dir: "e" | "w", step?: number, tone: Tone = "muted"): FigureElement => ({ kind: "label", at, label, labelAt: dir, ...opt(step, tone) });
const arrow = (from: Pt, to: Pt, step?: number, tone?: Tone): FigureElement => ({ kind: "vector", from, to, ...opt(step, tone) });
const frame = (x0: number, y0: number, x1: number, y1: number, step?: number): FigureElement[] =>
  ([[[x0, y0], [x1, y0]], [[x1, y0], [x1, y1]], [[x1, y1], [x0, y1]], [[x0, y1], [x0, y0]]] as [Pt, Pt][]).map(([from, to]) => ({ kind: "segment", from, to, dashed: true, ...opt(step, "muted") }));

type Node = { label: string; step?: number; tone?: Tone };
/** A top-down flowchart: boxes `w` wide centred on x, `pitch` apart, an arrow into each box after the first. */
const chain = (nodes: Node[], x: number, yTop: number, w: number, pitch = 1.2): FigureElement[] =>
  nodes.flatMap((n, i) => {
    const y = yTop - i * pitch;
    const into = i > 0 ? [arrow([x, y + pitch - 0.375], [x, y + 0.375], n.step)] : [];
    return [...into, box([x, y], w, n.label, n.step, n.tone)];
  });

type Row = { key: string; a: string; b: string; step?: number };
/** A two-column comparison: the two headings in boxes, then each row's key (muted) over its two values. */
const compare = (alt: string, heads: [string, string], rows: Row[]): Figure => {
  const top = 1.7 + (rows.length - 1) * 1.3;
  return fig(alt, top + 0.55, [
    box([2.5, top], 4.6, heads[0]),
    box([7.5, top], 4.6, heads[1]),
    ...rows.flatMap((r, i) => {
      const y = top - 0.85 - i * 1.3;
      return [note([5, y], r.key, r.step), text([2.5, y - 0.5], r.a, r.step), text([7.5, y - 0.5], r.b, r.step)];
    }),
  ]);
};

// ---- C01 The President -------------------------------------------------------------------------------------

/** Two heads: the President (head of the State) and the Prime Minister (head of the government). */
export const twoHeads = fig(
  "Two boxes side by side: the President, head of the State, and the Prime Minister, head of the government; an arrow of advice from the Prime Minister to the President; below, elected MPs and MLAs with an arrow up to the President, marked elect",
  5.4,
  [
    box([2.5, 4.6], 3.0, "President"),
    note([2.5, 3.85], "head of the State", 2),
    box([7.5, 4.6], 3.4, "Prime Minister"),
    note([7.5, 3.85], "head of the government"),
    arrow([5.8, 4.6], [4.0, 4.6], 3),
    note([4.9, 5.1], "advice", 3),
    box([2.5, 1.2], 4.6, "Elected MPs and MLAs", 4),
    arrow([2.5, 1.575], [2.5, 3.55], 4),
    side([2.6, 2.5], "elect", "e", 4),
  ],
);

/** The electoral college, one group of voters per point. */
export const presidentElection = fig(
  "A flowchart: elected MPs of both Houses, elected MLAs of all states, and the MLAs of the Union Territories of Delhi and Puducherry form the electoral college, which elects the President; nominated MPs and members of Legislative Councils have no vote",
  6.6,
  [
    box([5, 6.0], 2.6, "President"),
    box([5, 4.5], 4.2, "Electoral college"),
    arrow([5, 4.875], [5, 5.625]),
    box([1.65, 2.6], 2.8, "Elected MPs", 2),
    note([1.65, 1.85], "both Houses", 2),
    box([4.85, 2.6], 2.8, "Elected MLAs", 2),
    note([4.85, 1.85], "all states", 2),
    box([8.0, 2.6], 2.8, "UT MLAs", 3),
    note([8.0, 1.85], "Delhi, Puducherry", 3),
    arrow([1.65, 2.975], [3.4, 4.125], 2),
    arrow([4.85, 2.975], [4.9, 4.125], 2),
    arrow([8.0, 2.975], [6.6, 4.125], 3),
    box([5, 1.05], 2.6, "No vote", 4, "bad"),
    note([5, 0.38], "nominated MPs, Legislative Council members", 4),
  ],
);

/** The advice loop of Articles 74, the 42nd and the 44th Amendments. */
export const adviceLoop = fig(
  "A loop: the Council of Ministers gives advice to the President, who is bound by it under the 42nd Amendment; the President sends it back once under the 44th Amendment; the Council gives the same advice again; and the President must act on it, so real power lies with the ministers",
  5.6,
  [
    box([2.45, 4.5], 4.6, "Council of Ministers", 2),
    box([7.45, 4.5], 2.8, "President"),
    arrow([4.75, 4.5], [6.05, 4.5], 2),
    note([5.4, 5.2], "advice", 2),
    note([4.3, 3.3], "42nd: bound by advice", 3),
    arrow([7.45, 4.125], [7.45, 2.575], 4),
    box([7.45, 2.2], 4.9, "Sends back once (44th)", 4),
    arrow([5.0, 2.2], [4.55, 2.2], 5),
    box([2.45, 2.2], 4.2, "Same advice again", 5),
    arrow([2.45, 1.825], [2.45, 0.975], 5),
    box([2.45, 0.6], 4.2, "President must act", 5, "good"),
    note([7.4, 0.6], "real power: ministers", 6),
  ],
);

/** An ordinance on a time line: made while a House is not sitting, it lapses six weeks after Parliament meets. */
export const ordinanceTimeline = fig(
  "A time line: an ordinance is made while at least one House is not sitting; Parliament then meets, and six weeks later the ordinance lapses, unless an Act replaces it first",
  4.3,
  [
    { kind: "segment", from: [0.4, 1.6], to: [9.6, 1.6], tone: "muted" },
    { kind: "point", at: [1.2, 1.6], label: "Ordinance", labelAt: "n" },
    note([2.9, 3.75], "At least one House not sitting", 2),
    { kind: "point", at: [4.6, 1.6], label: "Parliament meets", labelAt: "s", step: 5 },
    { kind: "point", at: [8.6, 1.6], label: "Lapses", labelAt: "n", step: 5, tone: "bad" },
    { kind: "segment", from: [4.6, 2.6], to: [8.6, 2.6], step: 5 },
    note([6.6, 3.0], "six weeks", 5),
    text([6.6, 0.7], "unless an Act replaces it", 5, "good"),
  ],
);

/** The President's and the Governor's pardoning powers compared. */
export const pardonPresident = compare(
  "A table comparing the President under Article 72 and the Governor under Article 161: offences against Union laws and state laws; court-martial sentences, which the President can pardon and the Governor cannot; both act on the ministers' advice",
  ["President (Art 72)", "Governor (Art 161)"],
  [
    { key: "offences against", a: "Union laws", b: "state laws", step: 3 },
    { key: "court martial", a: "can pardon", b: "cannot", step: 5 },
    { key: "decided on", a: "ministers' advice", b: "ministers' advice", step: 6 },
  ],
);

/** Impeachment step by step. */
export const impeachment = fig(
  "A flowchart of impeachment on the ground of violating the Constitution: a quarter of a House's members sign the charge, 14 days' written notice, that House passes it by two-thirds of its total membership, the other House investigates and passes it by two-thirds of its total membership, and the President is removed",
  7.6,
  [
    note([5, 7.2], "Ground: violating the Constitution"),
    ...chain(
      [
        { label: "Charge: a quarter sign", step: 3 },
        { label: "14 days' written notice", step: 4 },
        { label: "That House: 2/3 of total", step: 5 },
        { label: "Other House investigates", step: 5 },
        { label: "Other House: 2/3 of total", step: 6 },
        { label: "President removed", step: 6, tone: "bad" },
      ],
      5, 6.4, 6.0, 1.2,
    ),
  ],
);

/** Who votes in the election and who in impeachment. */
export const electionVsImpeachment = compare(
  "A table comparing the President's election and impeachment: state MLAs vote in the election but take no part in impeachment; nominated MPs have no vote in the election but vote on impeachment",
  ["Election", "Impeachment"],
  [
    { key: "state MLAs", a: "vote", b: "no part", step: 1 },
    { key: "nominated MPs", a: "no vote", b: "vote", step: 2 },
  ],
);

/** The three emergencies. */
export const emergencies = fig(
  "The President above three emergencies: national under Article 352, in a state under Article 356, and financial under Article 360; each is declared on the ministers' advice",
  5.2,
  [
    box([5, 4.6], 3.0, "President"),
    box([1.8, 2.8], 2.8, "National"),
    box([5.0, 2.8], 2.8, "In a state"),
    box([8.2, 2.8], 2.8, "Financial"),
    arrow([4.0, 4.225], [2.2, 3.175]),
    arrow([5, 4.225], [5, 3.175]),
    arrow([6.0, 4.225], [7.8, 3.175]),
    note([1.8, 2.05], "Article 352"),
    note([5.0, 2.05], "Article 356"),
    note([8.2, 2.05], "Article 360"),
    box([5, 0.7], 6.8, "Each on the ministers' advice", 3, "good"),
  ],
);

// ---- C02 The Vice-President --------------------------------------------------------------------------------

/** The Vice-President's two jobs, and who elects the Vice-President. */
export const vpRoles = fig(
  "The Vice-President with two arrows: to chairing the Rajya Sabha, and to acting as President when the office is vacant or the President is absent or ill; below, MPs alone elect the Vice-President",
  5.2,
  [
    box([5, 4.6], 3.8, "Vice-President"),
    arrow([4.2, 4.225], [2.6, 3.175], 2),
    box([2.4, 2.8], 4.4, "Chairs Rajya Sabha", 2),
    arrow([5.8, 4.225], [7.4, 3.175], 3),
    box([7.6, 2.8], 4.4, "Acts as President", 3),
    note([7.55, 2.05], "vacant, absent or ill", 3),
    box([5, 0.7], 4.6, "Elected by MPs only", 4),
    arrow([5, 1.075], [5, 4.225], 4),
  ],
);

/** The Vice-President's electoral college. */
export const vpElection = fig(
  "A flowchart: elected MPs and nominated MPs together form the electoral college, which elects the Vice-President; state MLAs have no vote",
  6.2,
  [
    box([5, 5.6], 3.8, "Vice-President"),
    box([5, 4.1], 4.2, "Electoral college"),
    arrow([5, 4.475], [5, 5.225]),
    box([2.5, 2.3], 3.6, "Elected MPs"),
    box([7.5, 2.3], 3.6, "Nominated MPs", 2, "good"),
    arrow([2.8, 2.675], [4.0, 3.725]),
    arrow([7.2, 2.675], [6.0, 3.725], 2),
    box([5, 0.7], 4.8, "State MLAs: no vote", 3, "bad"),
  ],
);

/** Removing the Vice-President. */
export const vpRemoval = fig(
  "A flowchart: a resolution in the Rajya Sabha after 14 days' notice, passed by an effective majority of the Rajya Sabha, then agreed to by the Lok Sabha by a simple majority, and the Vice-President is removed; no ground is named and there is no impeachment",
  6.6,
  [
    ...chain(
      [
        { label: "Resolution in Rajya Sabha" },
        { label: "14 days' notice", step: 2 },
        { label: "Rajya Sabha: effective majority", step: 3 },
        { label: "Lok Sabha agrees: simple majority", step: 4 },
        { label: "Vice-President removed", step: 4, tone: "bad" },
      ],
      5, 6.0, 7.6, 1.2,
    ),
    note([5, 0.6], "no ground named, no impeachment", 5),
  ],
);

/** The Chairman of the Rajya Sabha. */
export const vpChairman = fig(
  "The Vice-President, ex officio, is the Chairman of the Rajya Sabha: not a member, with a casting vote on a tie; the Deputy Chairman presides when the Chairman's office is vacant",
  4.5,
  [
    box([2.6, 3.8], 3.8, "Vice-President"),
    note([2.6, 3.05], "ex officio"),
    arrow([4.5, 3.8], [5.0, 3.8]),
    box([7.4, 3.8], 4.8, "Chairman, Rajya Sabha"),
    note([7.4, 3.05], "not a member", 2),
    note([7.4, 2.45], "casting vote on a tie", 3),
    box([7.4, 1.0], 4.8, "Deputy Chairman", 5, "muted"),
    side([4.85, 1.0], "when vacant", "w", 5),
  ],
);

/** The Vice-President acts as President. */
export const vpActing = fig(
  "A flowchart: the President's office falls vacant; the Vice-President acts as President; an election is held within six months, and meanwhile the Deputy Chairman presides over the Rajya Sabha",
  5.3,
  [
    box([5, 4.7], 5.8, "President's office vacant"),
    arrow([5, 4.325], [5, 3.675]),
    box([5, 3.3], 5.8, "Vice-President acts"),
    arrow([4.0, 2.925], [2.9, 1.975], 3),
    box([2.5, 1.6], 4.6, "Election in 6 months", 3, "good"),
    arrow([6.0, 2.925], [7.1, 1.975], 6),
    box([7.5, 1.6], 4.6, "RS: Deputy Chairman", 6, "muted"),
  ],
);

/** The President and the Vice-President compared. */
export const presidentVsVp = compare(
  "A table comparing the President and the Vice-President: elected by elected MPs and MLAs, or by all MPs; qualified for the Lok Sabha, or the Rajya Sabha; removal starts in either House, or in the Rajya Sabha; a vacancy filled within six months, or as soon as possible",
  ["President", "Vice-President"],
  [
    { key: "elected by", a: "elected MPs and MLAs", b: "all MPs", step: 1 },
    { key: "qualified for", a: "Lok Sabha", b: "Rajya Sabha", step: 2 },
    { key: "removal starts in", a: "either House", b: "Rajya Sabha", step: 3 },
    { key: "vacancy filled", a: "within six months", b: "as soon as possible", step: 5 },
  ],
);

// ---- C03 Prime Minister and Council of Ministers -------------------------------------------------------------

/** The President appoints the PM, who heads the Council; the Council answers to the Lok Sabha. */
export const pmCouncil = fig(
  "The President appoints the Prime Minister, who heads the Council of Ministers; the Council answers to the Lok Sabha, which can vote it out, and then the whole Council goes together: collective responsibility",
  5.8,
  [
    box([3.6, 5.2], 2.8, "President", 2),
    arrow([3.6, 4.825], [3.6, 4.075], 2),
    side([3.75, 4.45], "appoints", "e", 2),
    box([3.6, 3.7], 3.6, "Prime Minister"),
    arrow([3.6, 3.325], [3.6, 2.575]),
    side([3.75, 2.95], "heads", "e"),
    box([3.6, 2.2], 5.6, "Council of Ministers"),
    arrow([6.4, 2.2], [7.0, 2.2], 3),
    box([8.3, 2.2], 2.6, "Lok Sabha", 3),
    note([8.3, 1.45], "can vote it out", 4),
    note([3.6, 1.35], "collective responsibility", 4),
  ],
);

/** How the President chooses a Prime Minister. */
export const pmChoice = fig(
  "A decision chart: if a party or group has a majority in the Lok Sabha, its leader is appointed Prime Minister; if not, the President judges who is likeliest to win the House's confidence, and may ask for a vote to prove it",
  5.4,
  [
    box([5, 4.8], 6.4, "Majority in the Lok Sabha?"),
    arrow([3.6, 4.425], [2.5, 3.175], 2),
    side([2.85, 3.85], "yes", "w", 2),
    box([2.5, 2.8], 4.6, "Its leader is PM", 2, "good"),
    arrow([6.4, 4.425], [7.5, 3.175], 3),
    side([7.15, 3.85], "no", "e", 3),
    box([7.5, 2.8], 4.6, "President judges", 3),
    arrow([7.5, 2.425], [7.5, 1.375], 4),
    box([7.5, 1.0], 4.6, "May ask for a vote", 4),
  ],
);

/** A no-confidence motion and what follows. */
export const noConfidence = fig(
  "A flowchart: a no-confidence motion, admitted with the support of 50 members, is passed and the whole Council falls; then the Council resigns, or the Lok Sabha is dissolved; the Rajya Sabha cannot remove the Council",
  6.0,
  [
    ...chain(
      [
        { label: "No-confidence motion" },
        { label: "50 members support it", step: 3 },
        { label: "Passed: whole Council falls", step: 4, tone: "bad" },
      ],
      5, 5.4, 6.6, 1.15,
    ),
    arrow([3.6, 2.725], [2.5, 1.975], 5),
    box([2.5, 1.6], 4.4, "Council resigns", 5),
    note([5, 1.6], "or", 5),
    arrow([6.4, 2.725], [7.5, 1.975], 5),
    box([7.5, 1.6], 4.4, "Lok Sabha dissolved", 5),
    note([5, 0.5], "Rajya Sabha cannot remove it", 6),
  ],
);

/** Ministers in the two Houses, and the six-month rule for a non-member. */
export const ministerSixMonths = fig(
  "Above, the Lok Sabha and the Rajya Sabha: a minister speaks in both but votes only in their own House. Below, a time line: a non-member is appointed minister and must win a seat within six months, or ceases to be a minister",
  5.0,
  [
    box([2.5, 4.4], 3.0, "Lok Sabha"),
    box([7.5, 4.4], 3.0, "Rajya Sabha"),
    note([5, 3.55], "speaks in both, votes in own", 4),
    { kind: "segment", from: [0.6, 1.6], to: [9.4, 1.6], tone: "muted", step: 5 },
    { kind: "point", at: [1.0, 1.6], label: "appointed", labelAt: "ne", step: 5 },
    { kind: "point", at: [7.6, 1.6], label: "six months", labelAt: "n", step: 5 },
    note([4.3, 2.55], "must win a seat", 5),
    text([7.6, 0.85], "no seat: ceases", 6, "bad"),
  ],
);

/** The Council of Ministers and the Cabinet inside it. */
export const councilRanks = fig(
  "A frame for the Council of Ministers, at most 15% of the Lok Sabha, holding three ranks: the Cabinet (the Prime Minister and the Cabinet ministers) in a dashed inner frame, then ministers of state, then deputy ministers",
  6.3,
  [
    note([5, 5.85], "At most 15% of the Lok Sabha", 1),
    ...frame(0.3, 0.3, 9.7, 5.45),
    note([5, 5.05], "Council of Ministers"),
    ...frame(0.7, 2.85, 9.3, 4.6, 4),
    note([5, 4.25], "Cabinet", 4),
    box([2.6, 3.35], 3.4, "Prime Minister"),
    box([6.9, 3.35], 4.2, "Cabinet ministers"),
    box([5, 2.05], 4.6, "Ministers of state"),
    box([5, 0.95], 4.6, "Deputy ministers"),
  ],
);

/** The Prime Minister links the Council and the President (Article 78). */
export const pmLink = fig(
  "The Council of Ministers, the Prime Minister and the President in a column: decisions and information pass down from the Council through the PM to the President; the President may ask the PM to put a matter to the Council",
  5.4,
  [
    box([5, 4.8], 5.0, "Council of Ministers"),
    box([5, 3.0], 3.6, "Prime Minister"),
    box([5, 1.2], 3.0, "President"),
    arrow([4.6, 4.425], [4.6, 3.375], 1),
    side([4.4, 3.9], "decisions", "w", 1),
    arrow([4.6, 2.625], [4.6, 1.575], 1),
    side([4.4, 2.1], "and information", "w", 2),
    arrow([5.4, 1.575], [5.4, 2.625], 3),
    side([5.6, 2.1], "asks", "e", 3),
    arrow([5.4, 3.375], [5.4, 4.425], 3),
    side([5.6, 3.9], "put to the Council", "e", 3),
  ],
);

// ---- C04 The two Houses of Parliament ------------------------------------------------------------------------

/** Parliament: the President and two Houses, and who elects each House. */
export const parliament = fig(
  "A dashed frame for Parliament holding the President, the Lok Sabha and the Rajya Sabha; below, the people elect the Lok Sabha and the state MLAs elect the Rajya Sabha",
  5.4,
  [
    ...frame(0.4, 1.95, 9.6, 5.1),
    note([1.6, 4.7], "Parliament"),
    box([5, 4.2], 2.8, "President", 5),
    box([2.6, 2.6], 3.6, "Lok Sabha"),
    box([7.4, 2.6], 3.6, "Rajya Sabha"),
    box([2.6, 0.6], 3.6, "The people", 3),
    arrow([2.6, 0.975], [2.6, 2.225], 3),
    box([7.4, 0.6], 3.6, "State MLAs", 4),
    arrow([7.4, 0.975], [7.4, 2.225], 4),
  ],
);

/** The President summons and prorogues both Houses and can dissolve the Lok Sabha. */
export const presidentAndHouses = fig(
  "The President above the Lok Sabha and the Rajya Sabha, with arrows to both: the President summons and prorogues each House; the Lok Sabha can also be dissolved",
  5.0,
  [
    box([5, 4.4], 2.8, "President"),
    box([2.0, 1.6], 3.6, "Lok Sabha"),
    box([8.0, 1.6], 3.6, "Rajya Sabha"),
    arrow([4.0, 4.025], [2.2, 1.975], 2),
    arrow([6.0, 4.025], [7.8, 1.975], 2),
    note([5, 2.6], "summons, prorogues", 2),
    text([2.0, 0.85], "can be dissolved", 3, "bad"),
  ],
);

/** Lok Sabha seats. */
export const lokSabhaSeats = fig(
  "The Lok Sabha, directly elected: up to 530 members from the states, with seats shared by the 1971 census, and up to 20 from the Union Territories",
  5.4,
  [
    note([5, 5.0], "directly elected"),
    box([5, 4.2], 3.6, "Lok Sabha"),
    box([2.6, 2.2], 4.2, "States: up to 530", 2),
    box([7.4, 2.2], 4.2, "UTs: up to 20", 2),
    arrow([3.0, 2.575], [4.0, 3.825], 2),
    arrow([7.0, 2.575], [6.0, 3.825], 2),
    note([2.6, 1.45], "by 1971 census", 3),
  ],
);

/** Rajya Sabha seats. */
export const rajyaSabhaSeats = fig(
  "The Rajya Sabha, up to 250 members: up to 238 elected by state MLAs by single transferable vote, and 12 nominated by the President",
  5.4,
  [
    note([5, 5.0], "up to 250"),
    box([5, 4.2], 3.6, "Rajya Sabha"),
    box([2.6, 2.2], 4.2, "238 elected"),
    box([7.4, 2.2], 4.2, "12 nominated"),
    arrow([3.0, 2.575], [4.0, 3.825]),
    arrow([7.0, 2.575], [6.0, 3.825]),
    note([2.6, 1.45], "by elected MLAs", 3),
    note([2.6, 0.85], "single transferable vote", 4),
    note([7.4, 1.45], "by the President"),
  ],
);

/** A permanent House: overlapping six-year terms, against the Lok Sabha's five years. */
const yr = (y: number) => 0.5 + 0.9 * y;
export const rajyaSabhaRotation = fig(
  "A time line in years from 0 to 10: three groups of Rajya Sabha members with six-year terms, starting two years apart, so a third retire every second year and the House goes on; below them, the Lok Sabha's single five-year term",
  5.8,
  [
    note([5, 5.4], "Rajya Sabha: never dissolved"),
    box([yr(3), 4.6], 5.4, "6-year term", undefined, undefined, 0.6),
    box([yr(5), 3.8], 5.4, "6-year term", undefined, undefined, 0.6),
    box([yr(7), 3.0], 5.4, "6-year term", undefined, undefined, 0.6),
    box([yr(2.5), 2.0], 4.5, "Lok Sabha: 5 years", 4, "muted", 0.6),
    { kind: "segment", from: [yr(0), 1.2], to: [yr(10), 1.2], tone: "muted" },
    ...[0, 2, 4, 6, 8, 10].map((y) => note([yr(y), 0.8], String(y))),
  ],
);

/** Presiding officers of the two Houses. */
export const presidingOfficers = compare(
  "A table comparing the Lok Sabha and the Rajya Sabha: presided over by the Speaker, or by the Vice-President as Chairman; the Speaker is a member, the Chairman is not; their deputies, the Deputy Speaker and the Deputy Chairman, are elected",
  ["Lok Sabha", "Rajya Sabha"],
  [
    { key: "presiding officer", a: "Speaker", b: "Vice-President", step: 2 },
    { key: "a member of the House?", a: "yes", b: "no", step: 3 },
    { key: "deputy, elected", a: "Deputy Speaker", b: "Deputy Chairman", step: 4 },
  ],
);

/** Who decides a disqualification. */
export const disqualification = fig(
  "Members must be at least 25 for the Lok Sabha and 30 for the Rajya Sabha. An office of profit or foreign citizenship goes to the President, who acts on the Election Commission's opinion; defection goes to the Speaker or the Chairman",
  5.6,
  [
    note([5, 5.2], "age: 25 Lok Sabha, 30 Rajya Sabha", 1),
    box([2.6, 4.2], 4.6, "Office of profit"),
    box([2.6, 3.1], 4.6, "Foreign citizenship"),
    arrow([2.6, 2.725], [2.6, 1.675], 5),
    box([2.6, 1.3], 4.6, "President decides", 5),
    note([3.3, 0.45], "Election Commission's opinion", 5),
    box([7.5, 3.1], 4.4, "Defection"),
    arrow([7.5, 2.725], [7.5, 1.675], 6),
    box([7.5, 1.3], 4.6, "Speaker or Chairman", 6),
  ],
);

// ---- C05 How a bill becomes law ------------------------------------------------------------------------------

/** A bill's journey to an Act. */
export const billToAct = fig(
  "A flowchart: a bill goes to the Lok Sabha and the Rajya Sabha, which must pass it in the same form; then the President's assent makes it an Act",
  6.1,
  [
    box([5, 5.6], 2.4, "Bill"),
    arrow([4.2, 5.225], [2.8, 4.375], 2),
    arrow([5.8, 5.225], [7.2, 4.375], 2),
    box([2.4, 4.0], 3.2, "Lok Sabha", 2),
    box([7.6, 4.0], 3.2, "Rajya Sabha", 2),
    note([5, 3.3], "same form", 3),
    arrow([2.6, 3.625], [4.2, 2.575], 6),
    arrow([7.4, 3.625], [5.8, 2.575], 6),
    box([5, 2.2], 4.6, "President's assent", 6),
    arrow([5, 1.825], [5, 1.075], 6),
    box([5, 0.7], 2.4, "Act", 6, "good"),
  ],
);

/** Kinds of bills. */
export const billKinds = fig(
  "A tree of bills, moved by a minister or a private member: an ordinary bill, introduced in either House; a Money Bill under Article 110; a Financial Bill under Article 117; and a Constitution amendment under Article 368",
  5.5,
  [
    note([5, 5.1], "moved by a minister or a private member", 1),
    box([1.5, 2.7], 2.0, "Bills"),
    ...([
      ["Ordinary: either House", 2],
      ["Money Bill, Article 110", 4],
      ["Financial Bill, Article 117", 5],
      ["Amendment, Article 368", 6],
    ] as const).flatMap(([label, step], i) => {
      const y = 4.2 - i * 1.0;
      return [arrow([2.5, 2.7], [3.5, y], step), box([6.6, y], 6.2, label, step)];
    }),
  ],
);

/** The readings in each House. */
export const billStages = fig(
  "A flowchart of a bill's stages: first reading, the bill introduced; second reading, with a committee; clause by clause, with amendments; third reading, passed or rejected; the other House's three readings; the President's assent",
  7.2,
  chain(
    [
      { label: "First reading: introduced", step: 1 },
      { label: "Second reading, committee", step: 2 },
      { label: "Clause by clause, amendments", step: 3 },
      { label: "Third reading: pass or reject", step: 4 },
      { label: "Other House: three readings", step: 5 },
      { label: "President's assent", step: 6, tone: "good" },
    ],
    5, 6.6, 6.8, 1.2,
  ),
);

/** A Money Bill's path. */
export const moneyBill = fig(
  "A flowchart of a Money Bill: recommended by the President, introduced in the Lok Sabha, returned by the Rajya Sabha within 14 days, the Lok Sabha accepts or rejects its recommendations, and it is passed by both Houses; the Rajya Sabha can only delay it",
  6.6,
  [
    ...chain(
      [
        { label: "President recommends" },
        { label: "Introduced in Lok Sabha" },
        { label: "Rajya Sabha: returns in 14 days", step: 3 },
        { label: "Lok Sabha accepts or rejects", step: 4 },
        { label: "Passed by both Houses", step: 5, tone: "good" },
      ],
      5, 6.0, 7.2, 1.2,
    ),
    note([5, 0.6], "Rajya Sabha can only delay", 6),
  ],
);

/** A deadlock and the joint sitting. */
export const jointSitting = fig(
  "A flowchart: a deadlock when the other House rejects the bill, the Houses disagree on amendments, or six months pass; the President calls a joint sitting; the Speaker presides; the bill passes by a majority of members present and voting",
  6.1,
  [
    box([1.6, 5.6], 2.6, "Rejected"),
    box([5.0, 5.6], 2.6, "Amendments"),
    box([8.4, 5.6], 2.6, "6 months"),
    arrow([2.0, 5.225], [4.2, 4.675]),
    arrow([5, 5.225], [5, 4.675]),
    arrow([8.0, 5.225], [5.8, 4.675]),
    ...chain(
      [
        { label: "Deadlock" },
        { label: "President calls joint sitting", step: 2 },
        { label: "Speaker presides", step: 3 },
        { label: "Majority present and voting", step: 4, tone: "good" },
      ],
      5, 4.3, 6.6, 1.2,
    ),
  ],
);

/** What the President can do with a bill. */
export const assentOptions = fig(
  "A bill at the President: assent, withhold assent, or return it; a returned bill passed again by both Houses must get assent; a Money Bill cannot be returned",
  5.3,
  [
    box([5, 4.8], 5.2, "Bill at the President"),
    arrow([3.6, 4.425], [1.9, 3.575], 1),
    box([1.7, 3.2], 2.6, "Assent", 1, "good"),
    arrow([5, 4.425], [5, 3.575], 1),
    box([5.0, 3.2], 2.6, "Withhold", 1, "bad"),
    arrow([6.4, 4.425], [8.1, 3.575], 2),
    box([8.3, 3.2], 2.6, "Return", 2),
    arrow([8.3, 2.825], [8.3, 2.075], 3),
    box([8.3, 1.7], 3.0, "Passed again", 3),
    arrow([6.8, 1.7], [6.0, 1.7], 3),
    box([4.6, 1.7], 2.8, "Must assent", 3, "good"),
    text([5, 0.6], "A Money Bill cannot be returned", 4, "bad"),
  ],
);

/** The budget: charged spending and demands for grants. */
export const budget = fig(
  "The annual financial statement splits into charged spending, such as the President's and judges' pay, which is discussed but not voted, and demands for grants, which the Lok Sabha votes to pass, reduce or refuse; a cut motion moves to reduce a demand",
  5.3,
  [
    box([5, 4.8], 6.2, "Annual financial statement"),
    arrow([3.6, 4.425], [2.7, 3.575], 3),
    box([2.5, 3.2], 3.8, "Charged", 3),
    note([2.5, 2.45], "President, judges' pay", 3),
    note([2.5, 1.85], "discussed, not voted", 4),
    arrow([6.4, 4.425], [7.3, 3.575], 5),
    box([7.5, 3.2], 4.4, "Demands for grants", 5),
    arrow([7.5, 2.825], [7.5, 2.075], 5),
    box([7.5, 1.7], 4.4, "Lok Sabha votes", 5),
    note([7.5, 0.95], "pass, reduce or refuse", 5),
    note([6.9, 0.35], "cut motion reduces a demand", 6),
  ],
);

/** Money in and out of the Consolidated Fund. */
export const consolidatedFund = fig(
  "No money is drawn without a law. The Finance Bill sets the taxes that go into the Consolidated Fund of India; the Appropriation Bill lets the government draw money out to spend; a vote on account grants money in advance",
  5.7,
  [
    note([5, 5.3], "No money drawn without a law", 2),
    box([2.6, 4.4], 4.6, "Finance Bill: taxes", 5),
    arrow([3.0, 4.025], [3.6, 2.775], 5),
    box([5, 2.4], 6.2, "Consolidated Fund of India"),
    arrow([5, 2.025], [5, 0.975]),
    side([4.8, 1.5], "Appropriation Bill", "w", 1),
    box([5, 0.6], 2.4, "Spending"),
    arrow([6.8, 2.025], [8.0, 0.975], 4),
    box([8.2, 0.6], 3.4, "Vote on account", 4, "muted"),
  ],
);

// ---- C06 Parliament's control of the executive ---------------------------------------------------------------

/** Parliament's three tools on the Council of Ministers. */
export const controlTools = fig(
  "Parliament watches the Council of Ministers through three tools: questions, motions and committees; only the Lok Sabha can remove the Council",
  5.3,
  [
    box([5, 4.6], 3.4, "Parliament", 2),
    arrow([4.0, 4.225], [2.0, 3.375], 3),
    box([1.8, 3.0], 2.8, "Questions", 3),
    arrow([5, 4.225], [5, 3.375], 4),
    box([5.0, 3.0], 2.8, "Motions", 4),
    arrow([6.0, 4.225], [8.0, 3.375], 5),
    box([8.2, 3.0], 2.8, "Committees", 5),
    arrow([1.8, 2.625], [3.6, 1.675], 3),
    arrow([5, 2.625], [5, 1.675], 4),
    arrow([8.2, 2.625], [6.4, 1.675], 5),
    box([5, 1.3], 5.6, "Council of Ministers"),
    note([5, 0.4], "only the Lok Sabha can remove it", 6),
  ],
);

/** Question Hour, Zero Hour and the kinds of question. */
export const questionHour = fig(
  "Question Hour, then Zero Hour at 12 noon. In Question Hour: starred questions get oral answers with supplementaries; unstarred questions get written answers with no follow-up; short notice questions, on urgent matters, get oral answers",
  5.1,
  [
    box([3.0, 4.6], 4.0, "Question Hour"),
    arrow([5.0, 4.6], [5.9, 4.6], 5),
    box([7.6, 4.6], 3.4, "Zero Hour", 5, "good"),
    note([7.6, 3.85], "12 noon", 5),
    box([3.0, 3.2], 4.6, "Starred: oral answer", 2),
    side([5.4, 3.2], "with supplementaries", "e", 2),
    box([3.0, 2.2], 4.6, "Unstarred: written", 3),
    side([5.4, 2.2], "no follow-up", "e", 3),
    box([3.0, 1.2], 4.6, "Short notice: oral", 4),
    side([5.4, 1.2], "urgent matter", "e", 4),
  ],
);

/** No-confidence and censure motions compared. */
export const motionsCompare = compare(
  "A table comparing a no-confidence motion and a censure motion: no reason needed, or reasons stated; if passed, the Council resigns, or no resignation is forced; aimed at the whole Council, or at one, some or all ministers",
  ["No-confidence", "Censure"],
  [
    { key: "reasons", a: "not needed", b: "must be stated", step: 3 },
    { key: "if passed", a: "Council resigns", b: "no forced resignation", step: 3 },
    { key: "aimed at", a: "whole Council", b: "one, some or all", step: 4 },
  ],
);

/** Adjournment and calling attention motions compared. */
export const urgentMotions = compare(
  "A table comparing an adjournment motion and a calling attention motion: one sets aside the listed business, the other asks for a minister's statement; one carries censure, the other does not; one is discussed, the other has no debate or vote",
  ["Adjournment", "Calling attention"],
  [
    { key: "does", a: "sets aside business", b: "minister's statement", step: 1 },
    { key: "censure", a: "an element of it", b: "none", step: 3 },
    { key: "debate", a: "discussed", b: "no debate or vote", step: 5 },
  ],
);

/** From the CAG's audit to the Public Accounts Committee. */
export const pacFlow = fig(
  "A flowchart: the CAG audits the accounts; the reports go to the President, who has them laid before Parliament; the Public Accounts Committee examines them. It has 15 Lok Sabha and 7 Rajya Sabha members, and its chairman is from the Opposition",
  6.4,
  [
    ...chain(
      [
        { label: "CAG audits accounts" },
        { label: "President" },
        { label: "Laid before Parliament" },
        { label: "Public Accounts Committee", step: 3, tone: "good" },
      ],
      5, 5.8, 6.0, 1.15,
    ),
    note([5, 1.55], "15 Lok Sabha + 7 Rajya Sabha", 4),
    note([5, 0.9], "chairman: Opposition", 6),
  ],
);

/** The financial committees side by side. */
export const committees = fig(
  "Four committees with their members: the Estimates Committee, 30, all from the Lok Sabha; the Public Accounts Committee, 22, from both Houses; the Committee on Public Undertakings, 22, from both Houses; departmental standing committees, since 1993. Their reports advise and do not bind",
  5.2,
  [
    box([2.7, 4.6], 4.8, "Estimates Committee", 1),
    side([5.3, 4.6], "30, all Lok Sabha", "e", 1),
    box([2.7, 3.6], 4.8, "Public Accounts"),
    side([5.3, 3.6], "22, both Houses", "e"),
    box([2.7, 2.6], 4.8, "Public Undertakings", 3),
    side([5.3, 2.6], "22, both Houses", "e", 3),
    box([2.7, 1.6], 4.8, "Departmental standing", 5),
    side([5.3, 1.6], "since 1993", "e", 5),
    note([5, 0.6], "Reports advise; they do not bind", 6),
  ],
);

// ---- C07 The Supreme Court and the High Courts ---------------------------------------------------------------

/** The integrated judiciary as a pyramid. */
export const courtLadder = fig(
  "A pyramid of courts: subordinate courts at the bottom, the High Courts above them, and the Supreme Court at the top, whose law binds every court; one integrated ladder for India",
  5.6,
  [
    note([5, 5.2], "its law binds every court", 4),
    box([5, 4.4], 3.6, "Supreme Court"),
    box([5, 3.0], 5.6, "High Courts"),
    box([5, 1.6], 7.6, "Subordinate courts"),
    note([5, 0.6], "one integrated ladder"),
  ],
);

/** Appointing Supreme Court judges. */
export const judgeAppointment = fig(
  "The collegium of the Chief Justice and senior judges recommends; the President appoints, after consulting judges; the 99th Amendment's commission was struck down in 2015",
  5.1,
  [
    box([5, 4.6], 3.2, "Collegium", 5),
    note([5, 3.85], "Chief Justice + senior judges", 5),
    arrow([5, 3.5], [5, 2.375], 5),
    side([5.2, 3.0], "recommends", "e", 5),
    box([5, 2.0], 4.6, "President appoints"),
    note([5, 1.25], "after consulting judges", 2),
    note([5, 0.5], "99th Amendment: struck down 2015", 6),
  ],
);

/** Who can be a Supreme Court judge, and when judges retire. */
export const judgeQualification = fig(
  "A citizen and one of: five years a High Court judge, ten years a High Court advocate, or a distinguished jurist. Retirement: 65 for the Supreme Court, 62 for a High Court",
  6.0,
  [
    note([5, 5.6], "A citizen, and one of these:", 1),
    box([5, 4.7], 6.8, "High Court judge, 5 years", 2),
    box([5, 3.7], 6.8, "High Court advocate, 10 years", 2),
    box([5, 2.7], 6.8, "Distinguished jurist", 3),
    note([5, 1.8], "retirement age", 4),
    box([2.6, 1.0], 4.6, "Supreme Court: 65", 4),
    box([7.4, 1.0], 4.6, "High Court: 62", 5),
  ],
);

/** Removing a judge. */
export const judgeRemoval = fig(
  "A flowchart of removing a judge for proved misbehaviour or incapacity: the motion is admitted, a three-member committee inquires, each House passes it by special majority, and the President orders removal; a High Court judge is removed the same way",
  6.6,
  [
    note([5, 6.2], "ground: proved misbehaviour or incapacity", 3),
    ...chain(
      [
        { label: "Removal motion admitted" },
        { label: "Three-member committee inquires" },
        { label: "Each House: special majority" },
        { label: "President's order", tone: "bad" },
      ],
      5, 5.4, 7.2, 1.15,
    ),
    note([5, 1.0], "High Court judge: same way", 6),
  ],
);

/** What the Supreme Court hears. */
export const jurisdiction = fig(
  "The Supreme Court's jurisdiction: original under Article 131, writ under Article 32, appellate under Articles 132 to 134, and special leave under Article 136",
  5.9,
  [
    box([5, 5.4], 3.6, "Supreme Court"),
    arrow([4.0, 5.025], [2.5, 4.375], 2),
    box([2.5, 4.0], 3.6, "Original", 2),
    note([2.5, 3.3], "Article 131", 2),
    arrow([6.0, 5.025], [7.5, 4.375], 3),
    box([7.5, 4.0], 3.6, "Writ", 3),
    note([7.5, 3.3], "Article 32", 3),
    arrow([5, 5.025], [4.2, 2.475], 4),
    box([2.5, 2.1], 3.6, "Appellate", 4),
    note([2.5, 1.4], "Articles 132 to 134", 4),
    arrow([5, 5.025], [5.8, 2.475], 5),
    box([7.5, 2.1], 3.6, "Special leave", 5),
    note([7.5, 1.4], "Article 136", 5),
  ],
);

/** The High Court, the courts under it, and who appoints their judges. */
export const highCourts = fig(
  "One High Court per state: the President appoints its judges, and it superintends the district courts below it, whose judges the Governor appoints",
  5.4,
  [
    note([2.4, 4.95], "one per state", 1),
    box([2.4, 4.2], 3.4, "High Court"),
    box([8.2, 4.2], 2.8, "President", 3),
    arrow([6.8, 4.2], [4.1, 4.2], 3),
    note([5.45, 4.75], "appoints", 3),
    arrow([2.4, 3.825], [2.4, 1.975], 5),
    side([2.6, 2.9], "superintends", "e", 5),
    box([2.4, 1.6], 3.4, "District courts", 5),
    box([8.2, 1.6], 2.8, "Governor", 6),
    arrow([6.8, 1.6], [4.1, 1.6], 6),
    note([5.45, 2.15], "appoints", 6),
  ],
);

/** Writs under Articles 32 and 226. */
export const writs = compare(
  "A table comparing Article 32 and Article 226: the Supreme Court or the High Courts; writs for Fundamental Rights, or for rights and any other purpose",
  ["Article 32", "Article 226"],
  [
    { key: "court", a: "Supreme Court", b: "High Courts", step: 3 },
    { key: "writs for", a: "Fundamental Rights", b: "rights + any purpose", step: 4 },
  ],
);

// ---- C08 Constitutional and other bodies ---------------------------------------------------------------------

/** Where a body comes from: the Constitution, an Act or a Cabinet resolution. */
export const bodyKinds = fig(
  "Three columns by source: the Constitution (the CAG, the UPSC, the Attorney General), an Act (the NHRC, the CVC, the Lokpal), and a Cabinet resolution (NITI Aayog)",
  3.4,
  [
    box([1.8, 2.8], 2.9, "Constitution", 1),
    box([5.0, 2.8], 2.9, "Act", 2),
    box([8.2, 2.8], 2.9, "Resolution", 3),
    ...(["CAG", "UPSC", "Attorney General"] as const).map((b, i) => text([1.8, 1.9 - i * 0.7], b, 4)),
    ...(["NHRC", "CVC", "Lokpal"] as const).map((b, i) => text([5.0, 1.9 - i * 0.7], b, 4)),
    text([8.2, 1.9], "NITI Aayog", 5),
  ],
);

/** Where the CAG's audit reports go (Article 151). */
export const cagReports = fig(
  "The CAG audits two sets of accounts: the Union's go to the President and then before Parliament; a state's go to the Governor and then before the state legislature. The CAG is the guardian of the public purse",
  5.8,
  [
    note([5, 5.4], "guardian of the public purse", 5),
    box([5, 4.6], 3.6, "CAG audits"),
    arrow([3.8, 4.225], [2.8, 3.575], 2),
    arrow([6.2, 4.225], [7.2, 3.575], 3),
    ...chain([{ label: "Union accounts", step: 2 }, { label: "President", step: 2 }, { label: "Parliament", step: 2 }], 2.6, 3.2, 4.2, 1.2),
    ...chain([{ label: "State accounts", step: 3 }, { label: "Governor", step: 3 }, { label: "State legislature", step: 3 }], 7.4, 3.2, 4.2, 1.2),
  ],
);

/** The Attorney General and the Advocate General compared. */
export const lawOfficers = compare(
  "A table comparing the Attorney General and the Advocate General: Article 76 or Article 165; appointed by the President or the Governor; qualified to be a Supreme Court judge or a High Court judge; holding office during the President's or the Governor's pleasure",
  ["Attorney General", "Advocate General"],
  [
    { key: "Article", a: "76", b: "165", step: 3 },
    { key: "appointed by", a: "President", b: "Governor", step: 4 },
    { key: "qualified as", a: "Supreme Court judge", b: "High Court judge", step: 4 },
    { key: "holds office at", a: "President's pleasure", b: "Governor's pleasure", step: 5 },
  ],
);

/** The UPSC and a state commission compared. */
export const pscCompare = compare(
  "A table comparing the UPSC and a state commission: members appointed by the President or the Governor; serving six years or to 65 or 62; removed by the President in both cases; advice that does not bind",
  ["UPSC", "State commission"],
  [
    { key: "appointed by", a: "President", b: "Governor", step: 3 },
    { key: "term", a: "6 years or to 65", b: "6 years or to 62", step: 4 },
    { key: "removed by", a: "President", b: "President", step: 5 },
    { key: "advice", a: "does not bind", b: "does not bind", step: 6 },
  ],
);

/** The National Commissions. */
export const nationalCommissions = fig(
  "National Commissions: for Scheduled Castes under Article 338; for Scheduled Tribes under Article 338A, from 2003; for Backward Classes under Article 338B, from 2018; and for Women, set up by an Act of 1990",
  5.5,
  [
    note([5, 5.0], "National Commission for:"),
    box([2.6, 4.2], 4.6, "Scheduled Castes", 1),
    side([5.1, 4.2], "Article 338", "e", 1),
    box([2.6, 3.2], 4.6, "Scheduled Tribes", 2),
    side([5.1, 3.2], "Article 338A (2003)", "e", 2),
    box([2.6, 2.2], 4.6, "Backward Classes", 3),
    side([5.1, 2.2], "Article 338B (2018)", "e", 3),
    box([2.6, 1.0], 4.6, "Women", 6, "muted"),
    side([5.1, 1.0], "Act of 1990", "e", 6),
  ],
);

/** Statutory bodies: the CVC's path to an Act, and two bodies set up by Acts. */
export const statutoryBodies = fig(
  "Left, the CVC: a resolution in 1964, an ordinance in 1998, an Act in 2003. Right, bodies set up by Acts: the NHRC by an Act of 1993 and the Lokpal by an Act of 2013",
  5.3,
  [
    note([2.4, 4.9], "CVC"),
    ...chain([{ label: "1964: resolution", step: 4 }, { label: "1998: ordinance", step: 5 }, { label: "2003: Act", step: 5, tone: "good" }], 2.4, 4.0, 4.0, 1.2),
    note([7.4, 4.9], "Set up by Acts"),
    box([7.4, 4.0], 4.6, "NHRC: Act of 1993", 1),
    box([7.4, 2.8], 4.6, "Lokpal: Act of 2013", 6),
  ],
);

/** The Planning Commission and NITI Aayog. */
export const nitiAayog = fig(
  "Both set up by Cabinet resolution: the Planning Commission of 1950, replaced by NITI Aayog in 2015, whose chairperson is the Prime Minister",
  4.7,
  [
    note([5, 4.3], "both by Cabinet resolution", 2),
    box([5, 3.4], 6.0, "Planning Commission, 1950", 2, "muted"),
    arrow([5, 3.025], [5, 2.175], 2),
    side([5.2, 2.6], "replaced by", "e", 2),
    box([5, 1.8], 6.0, "NITI Aayog, 2015", undefined, "good"),
    note([5, 1.0], "chair: the Prime Minister", 3),
  ],
);

// ---- C09 State government ------------------------------------------------------------------------------------

/** A state's government. */
export const stateGovernment = fig(
  "A state's government: the Governor at the top; the Chief Minister leading the Council of Ministers; and the legislature, a dashed frame holding the Legislative Assembly, directly elected, and the Legislative Council, in some states only",
  5.6,
  [
    box([5, 5.1], 3.0, "Governor"),
    box([2.5, 3.7], 3.6, "Chief Minister", 3),
    arrow([4.3, 3.7], [5.0, 3.7], 3),
    box([7.3, 3.7], 4.6, "Council of Ministers", 3),
    ...frame(0.1, 0.1, 9.9, 2.75, 4),
    note([5, 2.35], "Legislature", 4),
    box([2.6, 1.5], 4.6, "Legislative Assembly", 5),
    note([2.6, 0.6], "directly elected", 5),
    box([7.4, 1.5], 4.6, "Legislative Council", 6, "muted"),
    note([7.4, 0.6], "some states only", 6),
  ],
);

/** The Governor's advice and discretion. */
export const governorAdvice = fig(
  "The Council of Ministers advises the Governor; in ordinances and pardons the Governor acts on that advice. By the Governor's own discretion: reserving a bill for the President, and a report to the President",
  5.4,
  [
    box([2.6, 4.4], 4.6, "Council of Ministers"),
    box([7.6, 4.4], 3.0, "Governor"),
    arrow([4.9, 4.4], [6.1, 4.4]),
    note([5.5, 5.05], "advice"),
    arrow([7.6, 4.025], [7.6, 2.975], 3),
    side([7.4, 3.5], "own discretion", "w", 3),
    box([7.6, 2.6], 4.4, "Reserve a bill", 3),
    box([7.6, 1.4], 4.4, "Report to President", 4),
    arrow([2.6, 4.025], [2.6, 2.375], 6),
    side([2.8, 2.9], "on advice", "e", 6),
    box([2.6, 2.0], 4.4, "Ordinances, pardons", 6, "good"),
  ],
);

/** What the Governor can do with a bill. */
export const governorBill = fig(
  "A bill passed by the legislature reaches the Governor: assent, withhold assent, reserve it for the President, or return it; a returned bill passed again must get assent; a bill that endangers the High Court must be reserved",
  5.3,
  [
    box([5, 4.8], 6.2, "Bill passed by legislature"),
    arrow([3.0, 4.425], [1.5, 3.575], 3),
    box([1.3, 3.2], 2.2, "Assent", 3, "good"),
    arrow([4.3, 4.425], [3.85, 3.575], 3),
    box([3.75, 3.2], 2.2, "Withhold", 3, "bad"),
    arrow([5.7, 4.425], [6.15, 3.575], 3),
    box([6.25, 3.2], 2.2, "Reserve", 3),
    note([6.25, 2.45], "for President", 3),
    arrow([7.0, 4.425], [8.5, 3.575], 4),
    box([8.7, 3.2], 2.2, "Return", 4),
    arrow([8.7, 2.825], [8.7, 1.775], 5),
    box([8.45, 1.4], 2.9, "Passed again", 5),
    arrow([7.0, 1.4], [6.6, 1.4], 5),
    box([5.3, 1.4], 2.6, "Must assent", 5, "good"),
    note([4.5, 0.5], "High Court at risk: must reserve", 6),
  ],
);

/** The President's and the Governor's pardoning powers compared. */
export const pardonGovernor = compare(
  "A table comparing the President and the Governor: Article 72 or Article 161; a death sentence, which the President can pardon and the Governor can suspend, remit or commute; a court-martial sentence, which only the President can pardon; both act on the ministers' advice",
  ["President", "Governor"],
  [
    { key: "power under", a: "Article 72", b: "Article 161", step: 1 },
    { key: "death sentence", a: "can pardon", b: "suspend, remit, commute", step: 4 },
    { key: "court martial", a: "can pardon", b: "cannot", step: 5 },
    { key: "acts on", a: "ministers' advice", b: "ministers' advice", step: 6 },
  ],
);

/** The Chief Minister and the Council of Ministers. */
export const chiefMinister = fig(
  "The Governor appoints the Chief Minister, the majority's leader in the Assembly; the Chief Minister leads the Council of Ministers, which answers to the Legislative Assembly",
  5.5,
  [
    box([5, 4.9], 3.0, "Governor"),
    arrow([5, 4.525], [5, 3.975], 1),
    side([5.2, 4.25], "appoints", "e", 1),
    side([4.8, 4.25], "majority's leader", "w", 2),
    box([5, 3.6], 3.6, "Chief Minister", 1),
    arrow([5, 3.225], [5, 2.575], 1),
    box([5, 2.2], 4.8, "Council of Ministers", 1),
    arrow([5, 1.825], [5, 1.175], 4),
    side([5.2, 1.5], "answers to", "e", 4),
    box([5, 0.8], 4.8, "Legislative Assembly", 4),
  ],
);

/** The two Houses of a state compared. */
export const stateHouses = compare(
  "A table comparing the Legislative Assembly and the Legislative Council: in every state, or in some; 60 to 500 members, or 40 to one-third of the Assembly; elected all at once for five years, or a third retiring every two years",
  ["Assembly", "Council"],
  [
    { key: "found in", a: "every state", b: "some states", step: 1 },
    { key: "size", a: "60 to 500", b: "40 to 1/3 of Assembly", step: 3 },
    { key: "renewed", a: "all at once, 5 years", b: "1/3 every 2 years", step: 4 },
  ],
);

/** Who sits in a Legislative Council, drawn to scale. */
export const councilMembers = fig(
  "A column split to scale: a third of the Council elected by local bodies, a twelfth by graduates, a twelfth by teachers, a third by MLAs, and the rest nominated by the Governor",
  6.6,
  [
    box([5, 5.3], 7.0, "Local bodies: 1/3", 1, undefined, 2.0),
    box([5, 4.05], 7.0, "Graduates: 1/12", 2, "good", 0.5),
    box([5, 3.55], 7.0, "Teachers: 1/12", 2, "good", 0.5),
    box([5, 2.3], 7.0, "Elected by MLAs: 1/3", 3, undefined, 2.0),
    box([5, 0.8], 7.0, "Nominated by Governor", 5, "muted", 1.0),
  ],
);

/** When the two Houses of a state differ. */
export const stateHousesDiffer = fig(
  "A flowchart: the Assembly passes a bill; the Council rejects it or holds it three months; the Assembly passes it again; the Council can hold it one month at most; then it counts as passed by both Houses. A state has no joint sitting",
  7.0,
  [
    ...chain(
      [
        { label: "Assembly passes a bill" },
        { label: "Council rejects or holds 3 months", step: 1 },
        { label: "Assembly passes it again", step: 1 },
        { label: "Council holds 1 month at most", step: 2 },
        { label: "Passed by both Houses", step: 2, tone: "good" },
      ],
      5, 6.4, 7.4, 1.15,
    ),
    note([5, 0.9], "no joint sitting", 3),
  ],
);
