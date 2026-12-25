import type { Figure, FigureElement, Pt } from "../../types.ts";

/**
 * Figures for Rights and Local Government (NDA GAT polity): flowcharts, comparison tables, article cards and
 * the tiers of Panchayati Raj, all drawn from the lesson's own text. Steps match the points of the slide each
 * figure sits on (idea slide: intuition points).
 */

type Tone = FigureElement["tone"];
type At = FigureElement["labelAt"];
const opt = (step?: number, tone?: Tone) => ({ ...(step && { step }), ...(tone && { tone }) });
const box = (at: Pt, w: number, label: string, step?: number, tone?: Tone, h = 0.7): FigureElement => ({ kind: "box", at, w, h, label, ...opt(step, tone) });
/** A line of text whose anchor is `at`: above it by default, below it with "s". */
const text = (at: Pt, label: string, step?: number, tone?: Tone, labelAt: At = "n"): FigureElement => ({ kind: "label", at, label, labelAt, ...opt(step, tone) });
const note = (at: Pt, label: string, step?: number, tone: Tone = "muted"): FigureElement => text(at, label, step, tone, "s");
const arrow = (from: Pt, to: Pt, step?: number, tone?: Tone): FigureElement => ({ kind: "vector", from, to, ...opt(step, tone) });
const fig = (alt: string, y: [number, number], elements: FigureElement[]): Figure => ({ alt, axes: "none", view: { x: [0, 10], y }, elements });

/** Cards in two columns, filled row by row: one article or clause per card, each with its point's step. */
function cards(alt: string, list: [label: string, step?: number, tone?: Tone][]): Figure {
  const rows = Math.ceil(list.length / 2);
  const y = (r: number) => (rows - r - 0.5) * 1.0 + 0.15;
  return fig(alt, [0, rows + 0.3], list.map(([label, step, tone], i) => box([i % 2 === 0 ? 2.5 : 7.5, y(Math.floor(i / 2))], 4.9, label, step, tone, 0.75)));
}

/** Rows of "case → answer": a box on the left, an arrow, the answer's box on the right. */
function match(alt: string, rows: [left: string, right: string, step?: number][], leftW: number, rightW: number): Figure {
  const y = (i: number) => (rows.length - i - 0.5) * 0.95 + 0.15;
  const lx = 0.1 + leftW / 2;
  const rx = 9.9 - rightW / 2;
  return fig(
    alt,
    [0, rows.length * 0.95 + 0.3],
    rows.flatMap(([left, right, step], i) => [
      box([lx, y(i)], leftW, left, step, "muted"),
      arrow([0.18 + leftW, y(i)], [9.82 - rightW, y(i)], step),
      box([rx, y(i)], rightW, right, step, "good"),
    ]),
  );
}

/** Citizens inside every person in India: what covers citizens only, what covers everyone, and an outsider. */
function citizensWithin(
  alt: string,
  inner: { lines: string[]; step?: number },
  outer: { line: string; step?: number; frame?: number },
  outsider: { label: string; step?: number },
): Figure {
  return fig(alt, [0, 6], [
    { kind: "ellipse", centre: [5, 3], rx: 4.8, ry: 2.8, ...opt(outer.frame ?? outer.step, "muted") },
    text([2.45, 3.9], "Every person", outer.frame ?? outer.step, "muted"),
    text([2.45, 3.0], outer.line, outer.step),
    { kind: "ellipse", centre: [7.1, 3], rx: 2.35, ry: 1.9, ...opt(inner.step) },
    text([7.1, 4.0], "Citizens", inner.step),
    ...inner.lines.map((line, i) => text([7.1, 3.15 - i * 0.75], line, inner.step)),
    { kind: "point", at: [3.0, 1.7], label: outsider.label, labelAt: "s", ...opt(outsider.step, "bad") },
  ]);
}

// ---- C01 Fundamental Rights ------------------------------------------------------------------------------

/** Idea slide: Part III binds the State (a few articles bind private persons), courts strike down a law. */
export const rightsBindState = fig(
  "A diagram: a right is a claim others must respect; Part III, the Fundamental Rights, mainly limits the State (governments and legislatures) and, through a few articles such as 17, 23 and 24, private persons; a law taking a right away is struck down; Part III is justiciable, Part IV is not",
  [0.1, 7.2],
  [
    text([5, 6.6], "A right: a claim others must respect", 1),
    box([5, 5.8], 6.6, "Part III: Fundamental Rights", 2),
    box([2.8, 4.3], 3.4, "The State", 3),
    note([2.7, 3.85], "governments, legislatures", 3),
    arrow([4.0, 5.4], [3.2, 4.7], 4),
    box([7.6, 4.3], 3.8, "Private persons", 4, "muted"),
    note([7.7, 3.85], "e.g. Arts 17, 23, 24", 4),
    arrow([6.0, 5.4], [6.8, 4.7], 4, "muted"),
    box([3.0, 2.5], 5.4, "Law taking a right away", 5),
    arrow([5.7, 2.5], [6.5, 2.5], 5),
    box([8.1, 2.5], 3.2, "Struck down", 5, "bad"),
    box([2.8, 1.1], 2.8, "Part III", 6, "good"),
    note([2.8, 0.65], "justiciable", 6),
    box([7.4, 1.1], 2.8, "Part IV", 6, "muted"),
    note([7.4, 0.65], "not justiciable", 6),
  ],
);

const GROUPS_FULL = [
  "Right to Equality: Arts 14–18",
  "Right to Freedom: Arts 19–22",
  "Right against Exploitation: Arts 23, 24",
  "Freedom of Religion: Arts 25–28",
  "Cultural and Educational: Arts 29, 30",
  "Constitutional Remedies: Art 32",
];
const GROUPS_SHORT = ["Equality: Arts 14–18", "Freedom: Arts 19–22", "Exploitation: Arts 23, 24", "Religion: Arts 25–28", "Cultural: Arts 29, 30", "Remedies: Art 32"];
const groupY = (i: number) => 5.5 - i * 0.95;

/** "Six groups of rights": one bar per group, in article order, one per point. */
export const sixGroups = fig(
  "Six stacked bars, the groups of Fundamental Rights in article order: Equality, Articles 14 to 18; Freedom, 19 to 22; against Exploitation, 23 and 24; Freedom of Religion, 25 to 28; Cultural and Educational, 29 and 30; Constitutional Remedies, Article 32",
  [0.2, 6.0],
  GROUPS_FULL.map((label, i) => box([5, groupY(i)], 9.2, label, i + 1, i % 2 ? "good" : undefined)),
);

/** Worked example: the four articles placed in their groups, one per step. */
export const sixGroupsPicks = fig(
  "The six groups of Fundamental Rights as bars, with the worked example's articles marked beside their groups: (a) Article 23 at Exploitation, (b) Article 16 at Equality, (c) Article 29 at Cultural, (d) Article 22 at Freedom",
  [0.2, 6.0],
  [
    ...GROUPS_SHORT.map((label, i) => box([3.3, groupY(i)], 6.2, label, undefined, i % 2 ? "good" : undefined)),
    ...([
      [2, "(a) Art 23", 1],
      [0, "(b) Art 16", 2],
      [4, "(c) Art 29", 3],
      [1, "(d) Art 22", 4],
    ] as const).map(([row, label, step]): FigureElement => ({ kind: "point", at: [6.7, groupY(row)], label, labelAt: "e", step, tone: "bad" })),
  ],
);

/** "Right to Equality": Article 14, Article 15's five barred grounds, then Articles 16, 17 and 18. */
export const article15Grounds = fig(
  "Article 14, equality before the law; Article 15's five barred grounds as chips: religion, race, caste, sex and place of birth; language marked as not in the list, and special provisions marked as still allowed; below, Article 16, equal chance in public jobs, Article 17, no untouchability, and Article 18, no titles",
  [-0.05, 7.75],
  [
    box([5, 7.2], 7.4, "Art 14: equality before the law", 1),
    box([5, 6.2], 7.4, "Art 15: five barred grounds", 2),
    box([1.7, 5.2], 3.0, "Religion", 2, "bad"),
    box([5, 5.2], 3.0, "Race", 2, "bad"),
    box([8.3, 5.2], 3.0, "Caste", 2, "bad"),
    box([3.35, 4.3], 3.0, "Sex", 2, "bad"),
    box([6.65, 4.3], 3.3, "Place of birth", 2, "bad"),
    box([5, 3.3], 5.8, "Language: not in the list", 3, "muted"),
    box([5, 2.35], 7.4, "Special provisions still allowed", 4, "good"),
    box([5, 1.3], 8.6, "Art 16: equal chance in public jobs", 5),
    box([3.0, 0.4], 5.6, "Art 17: no untouchability", 6),
    box([7.9, 0.4], 3.9, "Art 18: no titles", 6),
  ],
);

/** "Rule of law" against its opposite, arbitrary power. */
export const ruleOfLaw = fig(
  "Two columns: the rule of law, where the law is supreme and the same law applies to all, brought in by Article 14 and including equality before the law; and its opposite, arbitrary power, a ruler's will with privileges for a few",
  [0.2, 4.4],
  [
    box([2.5, 3.9], 4.6, "Rule of law", 1, "good"),
    box([2.5, 2.9], 4.6, "Law is supreme", 1, "muted"),
    box([2.5, 2.0], 4.6, "Same law for all", 1, "muted"),
    note([2.5, 1.45], "Article 14 brings it in", 2),
    box([7.5, 3.9], 4.6, "Arbitrary power", 3, "bad"),
    box([7.5, 2.9], 4.6, "A ruler's will", 3, "muted"),
    box([7.5, 2.0], 4.6, "Privileges for a few", 3, "muted"),
    note([2.5, 0.85], "equality before the law", 4),
  ],
);

/** "Right to Freedom": Article 19's six freedoms, then Articles 20, 21 and 22, privacy and 21A. */
export const rightToFreedom = fig(
  "Article 19's six freedoms of citizens as chips: speech, assembly, association, movement, residence, profession, under reasonable restrictions; below, Article 20 for the accused and Article 22 for the arrested; Article 21, life and liberty, with privacy (2017) and Article 21A, education from 6 to 14",
  [1.0, 7.7],
  [
    text([5, 7.0], "Article 19: six freedoms of citizens", 1),
    ...["Speech", "Assembly", "Association", "Movement", "Residence", "Profession"].map((label, i) => box([[1.7, 5, 8.3][i % 3], i < 3 ? 6.2 : 5.3], 3.0, label, 1, "muted")),
    note([5, 4.8], "reasonable restrictions, e.g. public order", 2, "bad"),
    box([2.5, 3.5], 4.6, "Art 20: the accused", 3),
    box([2.5, 2.5], 4.6, "Art 22: the arrested", 3),
    box([7.5, 3.5], 4.9, "Art 21: life, liberty", 4),
    box([7.5, 2.5], 4.0, "Privacy (2017)", 5, "good"),
    box([7.5, 1.5], 4.6, "21A: education, 6–14", 6, "good"),
  ],
);

/** "Exploitation, religion and culture": one card per point; Articles 25 and 26 to 28 get a full row each. */
export const exploitationReligionCulture = fig(
  "Cards in four rows: Article 23, no forced labour, and 24, no child labour; Article 25, profess, practise and propagate religion; Articles 26 to 28, religious affairs, taxes and instruction; Article 29, language and culture, and 30, minority schools",
  [0, 4.3],
  [
    box([2.5, 3.65], 4.9, "23: no forced labour", 1, "bad", 0.75),
    box([7.5, 3.65], 4.9, "24: no child labour", 2, "bad", 0.75),
    box([5, 2.65], 9.9, "25: profess, practise, propagate religion", 3, undefined, 0.75),
    box([5, 1.65], 9.9, "26–28: religious affairs, taxes, instruction", 4, undefined, 0.75),
    box([2.5, 0.65], 4.9, "29: language, culture", 5, "good", 0.75),
    box([7.5, 0.65], 4.9, "30: minority schools", 6, "good", 0.75),
  ],
);

/** "Citizens only, or everyone": citizens inside every person; the tourist outside the citizens. */
export const citizensOnly = citizensWithin(
  "Two nested ovals: citizens, with Articles 15, 16, 19, 29 and 30, inside every person in India, with Articles 14, 20, 21 and 25; a foreign tourist sits in the outer oval only",
  { lines: ["Arts 15, 16, 19", "29 and 30"], step: 1 },
  { line: "Arts 14, 20, 21, 25", step: 2 },
  { label: "Foreign tourist", step: 3 },
);

/** "The right to property": out of Part III in 1978, now Article 300A. */
export const propertyRight = fig(
  "A flow: in 1950 the right to property was in Part III, Articles 19(1)(f) and 31; the 44th Amendment of 1978 moved it to Article 300A, under which property is taken only by authority of law; it is now a constitutional right, not enforceable through Article 32",
  [0.6, 6.0],
  [
    box([5, 5.4], 7.6, "1950: Part III, Arts 19(1)(f), 31", 1),
    arrow([5, 5.0], [5, 3.75], 2, "bad"),
    text([5.25, 4.35], "44th Amendment, 1978", 2, undefined, "e"),
    box([5, 3.35], 3.8, "Article 300A", 3, "good"),
    note([5, 2.85], "taken only by authority of law", 3),
    box([2.6, 1.3], 4.6, "Constitutional right", 4, "good"),
    box([7.5, 1.3], 4.6, "Not via Article 32", 4, "bad"),
  ],
);

// ---- C02 Writs -----------------------------------------------------------------------------------------------

/** Idea slide: a violated right goes to the Supreme Court (Art 32) or a High Court (Art 226); five writs. */
export const writsIdea = fig(
  "A diagram: a writ is a court's order that must be obeyed; a violated right goes to the Supreme Court under Article 32, for Fundamental Rights, or to a High Court under Article 226, also for other legal rights; both issue five writs: habeas corpus, mandamus, prohibition, certiorari and quo warranto",
  [1.1, 7.7],
  [
    text([5, 7.0], "A writ: a court's order that must be obeyed", 1),
    box([5, 6.0], 4.2, "Right violated", 2, "bad"),
    arrow([4.0, 5.6], [3.0, 4.95], 3),
    box([2.5, 4.6], 4.9, "Art 32: Supreme Court", 3),
    note([2.5, 4.15], "Fundamental Rights", 3),
    arrow([6.0, 5.6], [7.0, 4.95], 4),
    box([7.5, 4.6], 4.9, "Art 226: High Court", 4),
    note([7.5, 4.15], "also other legal rights", 4),
    ...["Habeas corpus", "Mandamus", "Prohibition"].map((label, i) => box([[1.7, 5, 8.3][i], 2.7], 3.1, label, 5, "good")),
    ...["Certiorari", "Quo warranto"].map((label, i) => box([[3.35, 6.65][i], 1.7], 3.1, label, 5, "good")),
  ],
);

/** "Article 32 and Article 226" side by side. */
export const art32vs226 = fig(
  "A table: Article 32, the Supreme Court, in Part III, for Fundamental Rights; Article 226, a High Court, not in Part III, also for legal rights; in an emergency Article 359 may suspend the right to move courts, except Articles 20 and 21",
  [0.8, 5.5],
  [
    box([2.5, 5.0], 4.9, "Article 32"),
    box([7.5, 5.0], 4.9, "Article 226"),
    box([2.5, 4.1], 4.9, "Supreme Court", 2, "muted"),
    box([7.5, 4.1], 4.9, "High Court", 4, "muted"),
    box([2.5, 3.2], 4.9, "In Part III", 2, "good"),
    box([7.5, 3.2], 4.9, "Not in Part III", 5, "muted"),
    box([2.5, 2.3], 4.9, "For Fundamental Rights", 3, "muted"),
    box([7.5, 2.3], 4.9, "Also for legal rights", 4, "good"),
    note([5, 1.5], "Emergency (Art 359): suspendable, not 20, 21", 6, "bad"),
  ],
);

/** "Habeas corpus and mandamus": who must act, and against whom each writ lies. */
export const habeasMandamus = fig(
  "Two flows. Habeas corpus, 'you may have the body': whoever holds a person, the State or a private person, produces him before the court, which frees him if the detention is unlawful. Mandamus, 'we command': the court orders a public official or body to do its duty; not against private persons or to enforce contracts, nor against the President or a Governor",
  [0, 6.9],
  [
    text([5, 6.25], "Habeas corpus: 'you may have the body'", 1),
    box([2.3, 5.3], 4.2, "Whoever holds him", 1),
    arrow([4.4, 5.3], [8.0, 5.3], 1),
    text([6.2, 5.3], "produces him", 1),
    box([8.9, 5.3], 1.8, "Court", 1),
    note([7.6, 4.85], "frees him if unlawful", 2, "good"),
    note([2.3, 4.85], "State or private person", 3),
    text([5, 3.2], "Mandamus: 'we command'", 4),
    box([1.4, 2.3], 2.2, "Court", 4),
    arrow([2.5, 2.3], [4.6, 2.3], 4),
    text([3.55, 2.3], "duty", 4),
    box([7.2, 2.3], 5.2, "Public official or body", 4),
    note([5, 1.35], "Not: private persons, contracts", 5, "bad"),
    note([5, 0.7], "Not: the President, a Governor", 6, "bad"),
  ],
);

/** "Prohibition and certiorari": along a case's life, prohibition acts only while it is pending. */
export const prohibitionCertiorari = fig(
  "A higher court acts against a lower court or tribunal acting beyond its jurisdiction. Along a case's life, from pending to the order passed: prohibition, which stops it, covers only the pending stage; certiorari, which calls up or quashes, covers both; prohibition prevents, certiorari also cures",
  [0.2, 6.2],
  [
    box([7.4, 5.6], 4.9, "Lower court, tribunal", 1, "muted"),
    box([1.9, 5.6], 3.2, "Higher court", 3),
    arrow([3.5, 5.6], [4.95, 5.6], 3, "bad"),
    note([7.4, 5.15], "acting beyond its jurisdiction", 3, "bad"),
    arrow([0.4, 3.65], [9.7, 3.65], undefined, "muted"),
    text([3.2, 3.65], "case pending", undefined, "muted"),
    { kind: "point", at: [6.2, 3.65], label: "order passed", labelAt: "n", tone: "muted" },
    box([3.35, 2.8], 5.5, "Prohibition: stops it", 4),
    box([5.1, 1.6], 9.0, "Certiorari: calls up or quashes", 5, "good"),
    note([5, 0.9], "prohibition prevents; certiorari also cures", 6),
  ],
);

/** "Quo warranto": the court asks an office holder by what authority he holds it. */
export const quoWarranto = fig(
  "A flow: the court asks a public office holder 'by what authority?'; with no lawful claim he is declared not entitled to the office; it covers public offices made by the Constitution or a law; any interested person may seek it",
  [0.1, 6.8],
  [
    box([5, 6.3], 5.2, "Any interested person", 4, "muted"),
    arrow([5, 5.9], [5, 5.25], 4),
    box([5, 4.9], 2.4, "Court", 1),
    arrow([5, 4.5], [5, 3.45], 1),
    text([5.25, 3.98], "'by what authority?'", 1, undefined, "e"),
    box([5, 3.1], 4.8, "Public office holder", 1),
    arrow([5, 2.7], [5, 1.75], 2, "bad"),
    text([5.25, 2.22], "no lawful claim", 2, "bad", "e"),
    box([5, 1.4], 6.0, "Not entitled to the office", 2, "bad"),
    note([5, 0.75], "public offices made by Constitution or law", 3),
  ],
);

/** "Which writ fits": each wrong to its writ, one per point. */
export const whichWrit = match(
  "Five rows, each wrong joined to its writ: a person unlawfully held, habeas corpus; a public duty not done, mandamus; a pending case beyond a court's power, prohibition; an order already passed beyond its power, certiorari; a public office held with no lawful claim, quo warranto",
  [
    ["Person unlawfully held", "Habeas corpus", 1],
    ["Public duty not done", "Mandamus", 2],
    ["Pending case, no power", "Prohibition", 3],
    ["Order passed, no power", "Certiorari", 4],
    ["Public office, no claim", "Quo warranto", 5],
  ],
  6.0,
  3.0,
);

/** Worked example: the three cases and their writs. */
export const writWorked = match(
  "Three rows: (a) a debtor locked in a moneylender's godown, habeas corpus; (b) a licence refused by the transport office, mandamus; (c) a tribunal overstepping while the hearing goes on, prohibition",
  [
    ["(a) Debtor locked in godown", "Habeas corpus", 1],
    ["(b) Licence refused", "Mandamus", 2],
    ["(c) Tribunal oversteps", "Prohibition", 3],
  ],
  6.0,
  3.0,
);

// ---- C03 Directive Principles ---------------------------------------------------------------------------

/** Idea slide: the Principles instruct the State; no court enforces them; laws apply them; a welfare state. */
export const directivesIdea = fig(
  "A diagram: the Directive Principles instruct the State; no court enforces them, but the State applies them in making laws; Fundamental Rights are limits on the State, Directive Principles its goals; together they aim at a welfare state",
  [0.15, 6.75],
  [
    box([5, 6.2], 5.0, "Directive Principles"),
    arrow([5, 5.85], [5, 5.25]),
    box([5, 4.85], 3.0, "The State"),
    arrow([4.0, 4.5], [3.0, 3.85], 3, "bad"),
    box([2.3, 3.45], 4.4, "No court enforces", 3, "bad"),
    arrow([6.0, 4.5], [7.0, 3.85], 4, "good"),
    box([7.45, 3.45], 5.0, "Applied in making laws", 4, "good"),
    box([2.5, 2.0], 4.2, "Rights: limits", 5, "muted"),
    box([7.5, 2.0], 4.2, "Principles: goals", 5, "muted"),
    arrow([2.9, 1.63], [3.9, 1.05], 6, "good"),
    arrow([7.1, 1.63], [6.1, 1.05], 6, "good"),
    box([5, 0.65], 3.6, "Welfare state", 6, "good"),
  ],
);

/** "What Part IV is": Articles 36 to 51, with 36 and 37. */
export const partIV = fig(
  "Part IV, Articles 36 to 51: Article 36 gives 'the State' the same meaning as Article 12; Article 37 says no court enforces them, yet they are fundamental in governance; the idea was borrowed from Ireland, and Ambedkar called it a novel feature",
  [0.3, 5.9],
  [
    box([5, 5.3], 6.4, "Part IV: Articles 36 to 51", 1),
    arrow([3.8, 4.9], [3.0, 4.2], 2),
    box([2.5, 3.8], 4.4, "Art 36: the State", 2),
    note([2.5, 3.35], "same as Art 12", 2),
    arrow([6.2, 4.9], [7.0, 4.2], 3),
    box([7.5, 3.8], 3.0, "Art 37", 3),
    note([7.5, 3.35], "no court enforces them", 3, "bad"),
    note([7.5, 2.75], "yet fundamental in governance", 4, "good"),
    text([5, 1.3], "Idea borrowed from Ireland", 5, "muted"),
    text([5, 0.5], "Ambedkar: a novel feature", 6, "muted"),
  ],
);

export const justiceCards = cards(
  "Six cards: Article 38, a just social order; 39(a), livelihood; 39(b) and (c), the common good; 39(d), equal pay; 39A, free legal aid; 41, work and education",
  [
    ["38: just social order", 1],
    ["39(a): livelihood", 2],
    ["39(b),(c): common good", 3],
    ["39(d): equal pay", 4],
    ["39A: free legal aid", 5, "good"],
    ["41: work, education", 6],
  ],
);

export const workersCards = cards(
  "Five cards: Article 43, a living wage; 40, village panchayats; 44, a uniform civil code, which means one set of laws for all citizens; 45, care up to the age of six",
  [
    ["43: living wage", 1],
    ["40: village panchayats", 2],
    ["44: uniform civil code", 3],
    ["UCC: one set of laws", 4, "muted"],
    ["45: care up to age 6", 5],
  ],
);

export const weakerCards = cards(
  "Six cards: Article 46, weaker sections and the SCs and STs; Article 47, nutrition and health, and prohibition; Article 48, modern agriculture, and no slaughter of cows and other cattle",
  [
    ["46: weaker sections", 1],
    ["46: SCs and STs", 2],
    ["47: nutrition, health", 3],
    ["47: prohibition", 4],
    ["48: modern agriculture", 5],
    ["48: no cow slaughter", 6],
  ],
);

export const environmentCards = cards(
  "Five cards: Article 48A, environment; 49, monuments; 50, a separate judiciary; 51, peace and security, and arbitration",
  [
    ["48A: environment", 1, "good"],
    ["49: monuments", 2],
    ["50: separate judiciary", 3],
    ["51: peace, security", 4],
    ["51: arbitration", 5],
  ],
);

/** "Added by amendments": each amendment and what it did, one row per point. */
export const principlesAmendments = match(
  "Six rows: the 42nd Amendment, 1976, added Articles 39A, 43A and 48A, and reworded 39(f); the 44th, 1978, added 38(2) on income inequality; the 86th, 2002, added 21A and rewrote Article 45; the 97th, 2011, added 43B on co-operatives",
  [
    ["42nd, 1976", "Adds 39A, 43A, 48A", 1],
    ["42nd, 1976", "Rewords 39(f)", 2],
    ["44th, 1978", "38(2): income inequality", 3],
    ["86th, 2002", "21A: education, 6–14", 4],
    ["86th, 2002", "Art 45 rewritten", 5],
    ["97th, 2011", "43B: co-operatives", 6],
  ],
  3.2,
  5.8,
);

/** "Rights and Principles compared", row by row; Part IVA noted below. */
export const rightsVsPrinciples = fig(
  "A table: Fundamental Rights are in Part III, enforced under Article 32, and a law against them is struck down, securing political democracy; Directive Principles are in Part IV, not enforced, a law short of them is not struck down, aiming at social and economic democracy; below, Part IVA, Article 51A, the Fundamental Duties",
  [0.1, 5.4],
  [
    box([2.5, 4.9], 4.9, "Fundamental Rights"),
    box([7.5, 4.9], 4.9, "Directive Principles", undefined, "good"),
    box([2.5, 4.0], 4.9, "Part III", 1, "muted"),
    box([7.5, 4.0], 4.9, "Part IV", 1, "muted"),
    box([2.5, 3.1], 4.9, "Enforced: Article 32", 2, "muted"),
    box([7.5, 3.1], 4.9, "Not enforced", 2, "muted"),
    box([2.5, 2.2], 4.9, "Law struck down", 3, "muted"),
    box([7.5, 2.2], 4.9, "Law not struck down", 3, "muted"),
    box([2.5, 1.3], 4.9, "Political democracy", 4, "muted"),
    box([7.5, 1.3], 4.9, "Social and economic", 4, "muted"),
    note([5, 0.75], "Part IVA (Art 51A): Fundamental Duties", 5),
  ],
);

/** Worked example: each case dropped into Part III, IV or IVA. */
export const threePartsWorked = fig(
  "Three columns, Part III rights, Part IV principles and Part IVA duties; the worked example's cases dropped in: (a) living wage and (b) monuments in Part IV, (c) profession in Part III, (d) composite culture in Part IVA",
  [1.4, 4.9],
  [
    box([1.5, 4.4], 2.9, "Part III"),
    box([4.55, 4.4], 2.9, "Part IV"),
    box([8.05, 4.4], 3.85, "Part IVA"),
    note([1.5, 3.95], "Rights"),
    note([4.55, 3.95], "Principles"),
    note([8.05, 3.95], "Duties"),
    box([4.55, 2.9], 2.9, "Living wage", 1, "good"),
    box([4.55, 2.0], 2.9, "Monuments", 2, "good"),
    box([1.5, 2.9], 2.9, "Profession", 3, "good"),
    box([8.05, 2.9], 3.85, "Composite culture", 4, "good"),
  ],
);

// ---- C04 Fundamental Duties ----------------------------------------------------------------------------

/** Idea slide: what a citizen owes (duties, Part IVA) beside what a citizen claims (rights). */
export const dutiesIdea = fig(
  "A diagram: from the citizen, duties, what one owes, in Part IVA, Article 51A, which no court enforces directly and Parliament may back by law; and rights, what one claims",
  [0.9, 6.3],
  [
    box([5, 5.7], 2.6, "Citizen"),
    arrow([5.9, 5.33], [6.8, 4.68], 1, "good"),
    box([7.45, 4.3], 4.9, "Duties: what one owes", 1, "good"),
    arrow([4.1, 5.33], [3.2, 4.68], 3, "muted"),
    box([2.5, 4.3], 4.2, "Rights: claims", 3, "muted"),
    arrow([7.45, 3.93], [7.45, 3.17], 4),
    box([7.45, 2.8], 4.9, "Part IVA: Article 51A", 4),
    note([7.45, 2.35], "no court enforces directly", 5, "bad"),
    note([7.45, 1.6], "Parliament may back them by law", 6),
  ],
);

/** "How Part IVA came": from no duties in 1950 to eleven today. */
export const dutiesHistory = fig(
  "A flow: 1950, no list of duties; 1976, the Swaran Singh Committee suggested 8; the 42nd Amendment, 1976, added 10, on the USSR's model; the 86th Amendment, 2002, added clause (k); today 11 duties, (a) to (k)",
  [0.85, 6.55],
  [
    box([3.6, 6.0], 6.6, "1950: no list of duties", 1, "muted"),
    arrow([3.6, 5.63], [3.6, 5.22], 2),
    box([3.6, 4.85], 6.6, "1976: Swaran Singh Committee", 2),
    text([7.0, 4.85], "suggested 8", 2, "muted", "e"),
    arrow([3.6, 4.48], [3.6, 4.07], 3),
    box([3.6, 3.7], 6.6, "42nd Amendment, 1976: 10", 3),
    text([7.0, 3.7], "USSR model", 4, "muted", "e"),
    arrow([3.6, 3.33], [3.6, 2.92], 5),
    box([3.6, 2.55], 6.6, "86th Amendment, 2002: (k)", 5),
    arrow([3.6, 2.18], [3.6, 1.77], 6),
    box([3.6, 1.4], 6.6, "Today: 11 duties, (a) to (k)", 6, "good"),
  ],
);

export const dutiesAtoE = cards(
  "Six cards for Article 51A: (a) the Constitution and Flag; (b) the freedom struggle; (c) sovereignty and unity; (d) defending the country; (e) harmony, and the dignity of women",
  [
    ["(a) Constitution, Flag", 1],
    ["(b) freedom struggle", 2],
    ["(c) sovereignty, unity", 3],
    ["(d) defend the country", 4],
    ["(e) harmony", 5],
    ["(e) women's dignity", 6],
  ],
);

export const dutiesFtoK = cards(
  "Six cards for Article 51A: (f) composite culture; (g) environment; (h) scientific temper; (i) public property; (j) excellence; (k) education, added in 2002",
  [
    ["(f) composite culture", 1],
    ["(g) environment", 2],
    ["(h) scientific temper", 3],
    ["(i) public property", 4],
    ["(j) excellence", 5],
    ["(k) education, 2002", 6, "good"],
  ],
);

/** "Citizens only": the duties sit inside the citizens; rights such as Arts 14 and 21 cover everyone. */
export const dutiesCitizensOnly = citizensWithin(
  "Two nested ovals: citizens, who carry the duties of Article 51A, inside every person in India, who have rights such as Articles 14 and 21; a foreigner sits in the outer oval only",
  { lines: ["Duties: Art 51A"], step: 1 },
  { line: "Rights: Arts 14, 21", step: 3, frame: 2 },
  { label: "Foreigner", step: 2 },
);

/** "Without a court to enforce": no direct enforcement; a law of Parliament can carry a duty to the courts. */
export const dutiesEnforcement = fig(
  "A diagram: a Fundamental Duty does not go to the courts directly; Parliament may make a law to enforce it, which courts may treat as reasonable; rights do not depend on doing duties",
  [0.8, 5.3],
  [
    box([2.2, 4.6], 4.0, "Fundamental Duty"),
    arrow([4.2, 4.6], [7.1, 4.6], 1, "bad"),
    text([5.65, 4.6], "not directly", 1, "bad"),
    box([8.4, 4.6], 2.6, "Courts", 1),
    arrow([2.6, 4.22], [4.0, 3.0], 2),
    box([5.3, 2.6], 4.6, "A law by Parliament", 2),
    arrow([6.6, 3.0], [8.0, 4.22], 3, "good"),
    text([7.9, 3.5], "reasonable", 3, "good", "e"),
    note([5, 1.5], "Rights do not depend on doing duties", 4),
  ],
);

/** "Parts III, IV and IVA" as three columns, with the two topics found in two Parts. */
export const threeParts = fig(
  "Three columns: Part III, rights, limits on the State, enforced by courts; Part IV, principles, the State's goals, no court; Part IVA, duties, for citizens, not enforced directly; below, the environment in Articles 48A and 51A(g), education in 21A and 51A(k)",
  [0.2, 5.3],
  [
    ...([
      [1.7, ["Part III", "Rights", "Limits State", "Courts enforce"], 1],
      [5, ["Part IV", "Principles", "State's goals", "No court"], 2],
      [8.3, ["Part IVA", "Duties", "For citizens", "Not directly"], 3],
    ] as const).flatMap(([x, labels, step]) => labels.map((label, r) => box([x, 4.8 - r * 0.9], 3.2, label, step, r === 0 ? (step === 3 ? "good" : undefined) : "muted"))),
    note([5, 1.5], "Environment: Art 48A and Art 51A(g)", 4),
    note([5, 0.85], "Education 6–14: Art 21A and Art 51A(k)", 5),
  ],
);

/** Worked example: each deed to its clause of Article 51A. */
export const dutiesWorked = match(
  "Four rows: (a) planting trees by a lake, clause (g); (b) refusing to damage buses, clause (i); (c) refusing a custom against women, clause (e); (d) standing for the National Anthem, clause (a)",
  [
    ["(a) Trees by a lake", "Clause (g)", 1],
    ["(b) Spares the buses", "Clause (i)", 2],
    ["(c) Custom against women", "Clause (e)", 3],
    ["(d) Stands for the Anthem", "Clause (a)", 4],
  ],
  6.0,
  3.0,
);

// ---- C05 Elections -------------------------------------------------------------------------------------

/** Idea slide: a constituency's voters elect a representative; FPTP and PR, and where India uses each. */
export const electionsIdea = fig(
  "A diagram: the voters of a constituency elect a representative. First past the post, where the most votes wins, is used for the Lok Sabha, the Assemblies and the panchayats; proportional representation, where seats follow votes, in its single transferable vote form, for the President, the Vice-President, the Rajya Sabha and the Councils",
  [0.05, 7.0],
  [
    box([2.9, 6.5], 5.4, "Voters of a constituency"),
    arrow([5.6, 6.5], [6.65, 6.5]),
    box([8.3, 6.5], 3.3, "Representative"),
    box([2.5, 5.1], 4.7, "First past the post", 3),
    note([2.5, 4.65], "most votes wins", 3),
    box([7.5, 5.1], 4.7, "Proportional", 4, "good"),
    note([7.5, 4.65], "seats follow votes", 4),
    ...["Lok Sabha", "Assemblies", "Panchayats"].map((label, i) => box([2.5, 3.2 - i * 0.9], 3.6, label, 5, "muted", 0.65)),
    note([7.5, 4.05], "single transferable vote", 6),
    ...["President", "Vice-President", "Rajya Sabha", "Councils"].map((label, i) => box([7.5, 3.0 - i * 0.85], 3.6, label, 6, "muted", 0.6)),
  ],
);

/** The hook's votes: P 40%, Q 30%, R 30% along a bar from x 2 to 9.8. */
const votesBar = (step?: number): FigureElement[] => [
  text([1.9, 4.3], "Votes", step, undefined, "w"),
  box([3.56, 4.3], 3.12, "P 40%", step, "good"),
  box([6.29, 4.3], 2.34, "Q 30%", step, "muted"),
  box([8.63, 4.3], 2.34, "R 30%", step),
];
const seatsRow = (y: number, parties: string, step?: number): FigureElement[] => [
  text([1.9, y], "Seats", step, undefined, "w"),
  ...[...parties].map((p, i) => box([2.39 + i * 0.78, y], 0.72, p, step, p === "P" ? "good" : p === "Q" ? "muted" : undefined, 0.6)),
];

/** "First past the post": the hook's example, P wins all 10 seats on 40% of the votes. */
export const fptpSeats = fig(
  "Ten constituencies, one member each; in each, votes P 40%, Q 30%, R 30%; P wins with the most votes though under half; P takes all 10 seats, where by vote share it would get 4",
  [1.5, 5.8],
  [
    text([5, 5.15], "10 constituencies, one member each", 1),
    ...votesBar(2),
    note([5.9, 3.85], "P wins: most votes, under half", 3),
    ...seatsRow(2.7, "PPPPPPPPPP", 4),
    note([5.9, 2.25], "P: all 10 seats; by vote share, 4", 4),
  ],
);

/** "Proportional representation": the same votes, seats in proportion; the list system. */
export const prSeats = fig(
  "Votes P 40%, Q 30%, R 30% and seats in proportion, 4, 3 and 3 of 10; below, the list system: a voter chooses a party, which fills its seats from its list; India uses the single transferable vote, not the list system",
  [0.8, 5.75],
  [
    text([5, 5.15], "Seats in proportion to votes", 1),
    ...votesBar(1),
    ...seatsRow(3.3, "PPPPQQQRRR", 1),
    box([1.3, 2.0], 2.0, "Voter", 3, "muted"),
    arrow([2.35, 2.0], [3.25, 2.0], 3),
    box([4.4, 2.0], 2.2, "Party", 3),
    arrow([5.55, 2.0], [6.35, 2.0], 4),
    box([8.1, 2.0], 3.4, "Party's list", 4, "good"),
    note([5, 1.5], "India: STV, not the list system", 5, "bad"),
  ],
);

/** "The single transferable vote": a ranked ballot, the quota, transfers. */
export const stvBallot = fig(
  "A ballot on which the voter ranks the candidates 1st, 2nd and 3rd; votes move to the next choice; below, the quota: votes divided by (seats + 1), plus 1",
  [0.7, 5.5],
  [
    text([2.3, 4.85], "Voter ranks the candidates", 1),
    ...["1st: Candidate A", "2nd: Candidate C", "3rd: Candidate B"].map((label, i) => box([2.3, 4.2 - i * 0.85], 4.0, label, 1, i ? "muted" : undefined, 0.65)),
    arrow([4.45, 4.1], [4.45, 3.45], 3, "good"),
    text([4.6, 3.78], "moves to next choice", 3, "good", "e"),
    box([5, 1.2], 7.4, "Quota = votes ÷ (seats + 1), + 1", 2, "good"),
  ],
);

/** Worked example: the quota for 200 votes and 4 seats. */
export const quotaWorked = fig(
  "The quota formula, votes divided by (seats + 1), plus 1; 200 divided by (4 + 1) is 40; 40 + 1 = 41; check: 5 times 41 is 205, more than 200, so at most 4 win",
  [1.9, 5.2],
  [
    text([5, 4.5], "Quota = votes ÷ (seats + 1), + 1", 1),
    box([2.7, 3.4], 4.6, "200 ÷ (4 + 1) = 40", 2),
    arrow([5.05, 3.4], [6.15, 3.4], 3),
    box([7.9, 3.4], 3.4, "40 + 1 = 41", 3, "good"),
    note([5, 2.75], "5 × 41 = 205 > 200: at most 4 win", 4),
  ],
);

/** "Universal adult franchise": every adult citizen; the voting age from 21 to 18. */
export const adultFranchise = fig(
  "Franchise, or suffrage, is the right to vote: every adult citizen, whatever their caste, religion, sex, education or wealth; Article 326 bases elections on adult suffrage; a line from 1950, voting age 21, to 1988, age 18 by the 61st Amendment; barred: unsound mind, crime, corrupt practice",
  [0.6, 6.6],
  [
    text([5, 5.9], "Franchise (suffrage): the right to vote", 1),
    text([5, 5.05], "Every adult citizen, whatever their", 2),
    ...["caste", "religion", "sex", "education", "wealth"].map((label, i) => text([1 + i * 2, 4.25], label, 2, "muted")),
    text([5, 3.4], "Article 326: adult suffrage", 3),
    { kind: "segment", from: [0.8, 2.4], to: [9.2, 2.4], step: 4, tone: "muted" },
    { kind: "point", at: [1.6, 2.4], label: "1950: age 21", labelAt: "n", step: 4 },
    { kind: "point", at: [7.0, 2.4], label: "1988: age 18", labelAt: "n", step: 5, tone: "good" },
    note([7.0, 2.4], "61st Amendment", 5),
    note([5, 1.3], "Barred: unsound mind, crime, corrupt practice", 6, "bad"),
  ],
);

/** "Reserved constituencies" against separate electorates. */
export const reservedSeats = fig(
  "Articles 330 and 332 reserve seats for SCs and STs. A reserved constituency: the candidate is SC or ST, all voters vote. A separate electorate, rejected: only the group's voters vote. The Delimitation Commission picks the seats: for STs the highest ST share, for SCs a high share spread across the state",
  [0.5, 6.0],
  [
    text([5, 5.35], "Arts 330, 332: seats for SCs and STs", 1),
    box([2.5, 4.5], 4.9, "Reserved constituency", 2, "good"),
    box([2.5, 3.55], 4.6, "Candidate: SC or ST", 2, "muted"),
    box([2.5, 2.7], 4.6, "Voters: all voters", 2, "muted"),
    box([7.5, 4.5], 4.7, "Separate electorate", 3, "bad"),
    box([7.5, 3.55], 4.6, "Voters: group only", 3, "muted"),
    note([7.5, 3.0], "rejected", 3, "bad"),
    note([5, 2.0], "Delimitation Commission picks them", 4),
    note([2.5, 1.2], "ST: highest share", 5),
    note([7.5, 1.2], "SC: high share, spread", 6),
  ],
);

/** "Delimitation": who sets up the Commission, and the force of its orders. */
export const delimitation = fig(
  "A flow: boundaries drawn for roughly equal populations; under Parliament's law the President appoints the Delimitation Commission, headed by a Supreme Court judge; its orders have the force of law and no court may question them; they are laid before the Lok Sabha and the Assembly, which cannot modify them",
  [0, 7.6],
  [
    text([5, 7.0], "Boundaries: roughly equal populations", 1),
    box([2.2, 6.1], 4.0, "Parliament's law", 2, "muted"),
    arrow([4.25, 6.1], [5.15, 6.1], 2),
    box([7.5, 6.1], 4.6, "President appoints", 2, "muted"),
    arrow([7.2, 5.73], [6.2, 5.07], 2),
    box([5, 4.7], 5.6, "Delimitation Commission", 2),
    note([5, 4.25], "head: a Supreme Court judge", 3),
    arrow([5, 3.7], [5, 3.17], 5),
    box([5, 2.8], 5.0, "Orders: force of law", 5, "good"),
    note([5, 2.35], "no court may question them", 5, "bad"),
    box([2.5, 1.0], 3.0, "Lok Sabha", 6, "muted"),
    box([7.5, 1.0], 3.0, "Assembly", 6, "muted"),
    note([5, 0.55], "laid before them; cannot modify", 6),
  ],
);

/** "The Election Commission": which elections it runs, which the State Election Commission runs. */
export const electionCommission = fig(
  "The Election Commission, Article 324, runs elections to Parliament, the state legislatures, the President and the Vice-President; the State Election Commission runs panchayat and municipal elections; disputes go to the High Court as election petitions",
  [0.3, 6.9],
  [
    box([5, 6.3], 4.8, "Election Commission", 1),
    text([7.55, 6.3], "Art 324", 1, "muted", "e"),
    arrow([5, 5.93], [5, 5.42], 2),
    ...["Parliament", "State legislatures", "President", "Vice-President"].map((label, i) => box([i % 2 ? 7.4 : 2.6, i < 2 ? 5.0 : 4.2], 4.4, label, 2, "muted", 0.6)),
    box([5, 2.9], 6.2, "State Election Commission", 3, "good"),
    arrow([5, 2.53], [5, 2.12], 3),
    box([2.6, 1.8], 4.4, "Panchayats", 3, "muted", 0.6),
    box([7.4, 1.8], 4.4, "Municipalities", 3, "muted", 0.6),
    note([5, 0.95], "Disputes: election petition to the High Court", 6, "bad"),
  ],
);

/** "Recognising political parties": national and state parties, and the reserved symbol. */
export const partyRecognition = fig(
  "The Election Commission recognises national and state parties; a state party in four or more states can qualify as a national party; each recognised party gets a reserved symbol",
  [0.8, 5.3],
  [
    box([5, 4.8], 7.0, "Election Commission recognises", 1),
    arrow([4.0, 4.43], [3.0, 3.77], 1),
    arrow([6.0, 4.43], [7.0, 3.77], 1),
    box([2.6, 3.4], 4.0, "National party", 1),
    box([7.4, 3.4], 4.0, "State party", 1, "muted"),
    arrow([6.2, 2.75], [3.8, 2.75], 2, "good"),
    note([5, 2.6], "in four or more states", 2),
    note([5, 1.5], "each gets a reserved symbol", 3),
  ],
);

// ---- C06 Panchayati Raj --------------------------------------------------------------------------------

/** Idea slide: three levels of panchayats over the gram sabha, municipalities for towns, the two Amendments. */
export const localGovIdea = fig(
  "Local government, closest to the people: panchayats for villages at the district, intermediate and village levels, with the gram sabha of all voters below; municipalities for towns and cities; the 73rd and 74th Amendments",
  [0.4, 6.7],
  [
    text([5, 6.05], "Local government: closest to the people", 1),
    text([3.0, 5.25], "Panchayats (villages)", 3),
    box([3.0, 4.7], 3.4, "District level", 3, undefined, 0.75),
    box([3.0, 3.75], 4.4, "Intermediate level", 3, undefined, 0.75),
    box([3.0, 2.8], 5.4, "Village level", 3, undefined, 0.75),
    box([3.0, 1.75], 5.4, "Gram sabha: all voters", 5, "good", 0.75),
    text([7.95, 4.45], "Towns and cities", 4),
    box([7.95, 3.75], 3.6, "Municipalities", 4, undefined, 0.75),
    note([3.0, 1.15], "73rd Amendment", 6),
    note([7.95, 1.15], "74th Amendment", 6),
  ],
);

/** "Before the Constitution": 1882 to 1950 along a line of years. */
const yr = (y: number) => 1 + ((y - 1882) * 8) / 68;
export const beforeConstitution = fig(
  "A line of years: 1882, Lord Ripon's local boards, the Magna Carta of local self-government; 1919, village panchayats in many provinces; Gandhiji's call to decentralise; 1950, local government in the State List and Article 40 on village panchayats",
  [0.8, 4.7],
  [
    { kind: "segment", from: [0.5, 2.2], to: [9.6, 2.2], tone: "muted" },
    { kind: "point", at: [yr(1882), 2.2], step: 1 },
    note([yr(1882), 2.2], "1882", 1),
    text([yr(1882), 2.6], "Ripon: local boards", 1),
    text([yr(1882), 3.3], "the Magna Carta", 2, "good"),
    { kind: "point", at: [yr(1919), 2.2], step: 3 },
    note([yr(1919), 2.2], "1919", 3),
    note([yr(1919), 1.4], "village panchayats in provinces", 3),
    text([6.0, 3.3], "Gandhiji: decentralise", 4),
    { kind: "point", at: [yr(1950), 2.2], step: 5 },
    note([yr(1950), 2.2], "1950", 5),
    text([yr(1950), 2.6], "State List", 5),
    text([yr(1950), 4.0], "Art 40: village panchayats", 6),
  ],
);

/** "Committees after 1950", one per point. */
export const committees = fig(
  "A line of committees: 1957, Balwantrai Mehta, three tiers; 1959, Rajasthan first, at Nagaur; 1977–78, Ashok Mehta, two tiers; 1985, G.V.K. Rao, the district for planning; 1986, L.M. Singhvi, constitutional status; 1988–89, P.K. Thungon, constitutional status and a five-year term",
  [0.5, 5.5],
  [
    { kind: "segment", from: [2.0, 0.6], to: [2.0, 5.4], tone: "muted" },
    ...([
      ["1957", "Balwantrai Mehta: three tiers"],
      ["1959", "Rajasthan first: Nagaur"],
      ["1977–78", "Ashok Mehta: two tiers"],
      ["1985", "G.V.K. Rao: district for planning"],
      ["1986", "L.M. Singhvi: constitutional status"],
      ["1988–89", "P.K. Thungon: status, 5-year term"],
    ] as const).flatMap(([year, event], i): FigureElement[] => [
      { kind: "point", at: [2.0, 5.0 - i * 0.8], label: year, labelAt: "w", step: i + 1, tone: "muted" },
      text([2.0, 5.0 - i * 0.8], event, i + 1, undefined, "e"),
    ]),
  ],
);

/** "The 73rd Amendment (1992)": Part IX's three levels, the 20 lakh rule, the gram sabha. */
export const amendment73 = fig(
  "Passed in 1992, in force in 1993: Part IX, Articles 243 to 243O, and the Eleventh Schedule; Article 243B's three levels, district, intermediate and village, the intermediate one skippable in a state of not more than 20 lakh people; the gram sabha, Article 243A",
  [1.0, 6.7],
  [
    text([5, 6.05], "Passed 1992, in force 1993", 1),
    text([5, 5.3], "Part IX (Arts 243–243O), Eleventh Schedule", 2),
    box([3.4, 4.5], 3.4, "District level", 3, undefined, 0.75),
    text([5.25, 4.5], "Art 243B", 3, "muted", "e"),
    box([3.4, 3.55], 4.6, "Intermediate level", 3, undefined, 0.75),
    text([5.85, 3.55], "skip if ≤ 20 lakh", 4, "bad", "e"),
    box([3.4, 2.6], 5.8, "Village level", 3, undefined, 0.75),
    box([3.4, 1.55], 5.8, "Gram sabha: Art 243A", 5, "good", 0.75),
  ],
);

/** A panchayat's five-year term, an early dissolution, and the new panchayat for the rest of the term. */
function termFigure(alt: string, worked: boolean): Figure {
  const x = (year: number) => 1 + 1.6 * year;
  return fig(alt, [0.8, 5.6], [
    box([5, 4.3], 8.0, "Five-year term (Art 243E)", worked ? undefined : 1),
    { kind: "segment", from: [x(0), 1.5], to: [x(5), 1.5], tone: "muted" },
    ...["0", "1", "2", "3", "4", "5 years"].map((label, i) => note([x(i), 1.5], label)),
    box([x(1), 2.7], 3.2, "Old panchayat", worked ? undefined : 2, "muted"),
    text([x(2), 3.15], "dissolved", 2, "bad"),
    { kind: "box", at: [x(2.25), 2.7], w: 0.8, h: 0.7, step: 2, tone: "bad" },
    note([x(2.25), 2.25], "election within 6 months", 2, "bad"),
    box([x(3.75), 2.7], 4.0, worked ? "At most 3 years" : "New: rest of term", 3, "good"),
    text([5, 4.95], "State Election Commission runs the polls", 4),
  ]);
}

/** "Term and elections". */
export const panchayatTerm = termFigure(
  "A bar of the five-year term under Article 243E; a panchayat dissolved early, a new one elected within six months, serving only the rest of the term; the State Election Commission runs the polls",
  false,
);

/** Worked example: dissolved two years in; new panchayat within six months, at most three years. */
export const panchayatTermWorked = termFigure(
  "A bar of the five-year term; the old panchayat dissolved two years in; the new one elected within six months, serving at most 3 years, to the end of the old term; the State Election Commission runs the polls",
  true,
);

/** "Reserved seats": SC and ST seats by population, a third for women, a third of chairpersons. */
export const panchayatReservation = fig(
  "From the seats filled by direct election: SC and ST seats in proportion to population, a third of them for SC and ST women; at least a third of all seats for women, which includes those; and at least a third of chairpersons' posts for women",
  [0.4, 5.5],
  [
    box([5, 5.0], 7.6, "Seats filled by direct election"),
    arrow([3.8, 4.63], [3.0, 3.97], 1),
    box([2.5, 3.6], 4.8, "SC, ST: by population", 1),
    arrow([6.2, 4.63], [7.0, 3.97], 2, "good"),
    box([7.5, 3.6], 4.8, "At least 1/3: women", 2, "good"),
    arrow([2.5, 3.23], [2.5, 2.67], 3, "good"),
    box([2.5, 2.3], 4.8, "1/3 of these: women", 3, "good"),
    arrow([4.95, 2.45], [6.2, 3.2], 3, "good"),
    box([5, 0.9], 7.4, "Chairpersons: at least 1/3 women", 4, "good"),
  ],
);

/** "Powers and money": powers and taxes by state law, the Eleventh Schedule, the State Finance Commission. */
export const panchayatPowers = fig(
  "A flow: the state legislature, by law under Article 243G, gives panchayats powers over the Eleventh Schedule's 29 subjects, not police or public order, and lets them levy taxes, tolls and fees; a State Finance Commission reviews their finances every five years",
  [0.4, 6.4],
  [
    box([5, 5.9], 4.4, "State legislature", 1, "muted"),
    arrow([5, 5.53], [5, 4.87], 1),
    text([5.2, 5.18], "by law (Art 243G)", 1, "muted", "e"),
    box([5, 4.5], 3.2, "Panchayats", 1),
    arrow([4.2, 4.13], [3.2, 3.47], 2),
    box([2.4, 3.1], 4.4, "Eleventh Schedule", 2, "good"),
    note([2.4, 2.65], "29 subjects", 2),
    note([2.4, 2.05], "not police, public order", 4, "bad"),
    arrow([5.8, 4.13], [6.8, 3.47], 5),
    box([7.5, 3.1], 4.4, "Taxes, tolls, fees", 5, "good"),
    box([5, 0.9], 8.6, "State Finance Commission, every 5 years", 6, "muted"),
  ],
);

/** "The 74th Amendment (1992)": panchayats and municipalities side by side, joined in district planning. */
export const amendment74 = fig(
  "Two columns: panchayats, Part IX, the Eleventh Schedule's 29 subjects; municipalities, Part IXA, the Twelfth Schedule's 18 subjects; the State Election Commission runs both elections; a District Planning Committee consolidates both plans; a Metropolitan Planning Committee for metropolitan areas",
  [0.5, 6.1],
  [
    box([2.5, 5.6], 4.9, "Panchayats"),
    box([7.5, 5.6], 4.9, "Municipalities", 1),
    box([2.5, 4.7], 4.9, "Part IX", undefined, "muted"),
    box([7.5, 4.7], 4.9, "Part IXA", 1, "muted"),
    box([2.5, 3.8], 4.9, "Eleventh: 29 subjects", undefined, "muted"),
    box([7.5, 3.8], 4.9, "Twelfth: 18 subjects", 2, "muted"),
    note([5, 3.3], "Elections: State Election Commission", 3),
    arrow([2.5, 2.72], [3.4, 2.28], 4, "good"),
    arrow([7.5, 2.72], [6.6, 2.28], 4, "good"),
    box([5, 1.9], 6.4, "District Planning Committee", 4, "good"),
    note([5, 1.25], "Metropolitan Planning Committee: metro areas", 5),
  ],
);

/** "PESA, 1996": Part IX reaches the Scheduled Areas only through PESA. */
export const pesa = fig(
  "Part IX does not by itself reach the Scheduled Areas of the Fifth Schedule; the PESA Act, 1996, extends it there with changes, giving rights over minor forest produce and the power to stop land alienation; the Sixth Schedule areas have their own councils and no PESA",
  [0.4, 6.0],
  [
    box([1.3, 5.4], 2.2, "Part IX"),
    box([7.9, 5.4], 3.8, "Scheduled Areas", 1),
    note([7.9, 4.95], "Fifth Schedule", 1),
    arrow([2.45, 5.4], [5.95, 5.4], 2, "bad"),
    text([4.2, 5.4], "not by itself", 2, "bad"),
    box([3.2, 3.7], 3.8, "PESA Act, 1996", 3, "good"),
    arrow([5.15, 3.9], [6.6, 4.4], 3, "good"),
    note([3.2, 3.25], "extends Part IX, with changes", 3),
    box([2.6, 1.8], 4.8, "Minor forest produce", 4),
    box([7.5, 1.8], 4.9, "Stops land alienation", 5),
    note([5, 1.1], "Sixth Schedule areas: own councils, no PESA", 6),
  ],
);
