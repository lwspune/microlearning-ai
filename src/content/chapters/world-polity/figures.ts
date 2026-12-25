import type { Figure, FigureElement, Pt } from "../../types.ts";

/**
 * Figures for Democracy, the UN and Foreign Policy: comparison tables, organisation charts, flowcharts and
 * year lists, every fact and date taken from the lesson text. Steps match the points of the slide each figure
 * sits on (idea slide: intuition points).
 */

type Tone = FigureElement["tone"];
const opt = (step?: number, tone?: Tone) => ({ ...(step && { step }), ...(tone && { tone }) });
const box = (at: Pt, w: number, label: string, step?: number, tone?: Tone, h = 0.7): FigureElement => ({ kind: "box", at, w, h, label, ...opt(step, tone) });
/** An empty box: a seat in a chamber. */
const seat = (at: Pt, w: number, h: number, step?: number, tone?: Tone): FigureElement => ({ kind: "box", at, w, h, ...opt(step, tone) });
/** Text centred on `at` (a label hung below its anchor has its middle about 0.31 units down). */
const text = (at: Pt, label: string, step?: number, tone?: Tone): FigureElement => ({ kind: "label", at: [at[0], at[1] + 0.31], label, labelAt: "s", ...opt(step, tone) });
/** Text starting just right of `at`, centred on its height. */
const left = (at: Pt, label: string, step?: number, tone?: Tone): FigureElement => ({ kind: "label", at, label, labelAt: "e", ...opt(step, tone) });
/** Text ending just left of `at`, centred on its height. */
const right = (at: Pt, label: string, step?: number, tone?: Tone): FigureElement => ({ kind: "label", at, label, labelAt: "w", ...opt(step, tone) });
const arrow = (from: Pt, to: Pt, step?: number, tone: Tone = "muted"): FigureElement => ({ kind: "vector", from, to, ...opt(step, tone) });
const line = (from: Pt, to: Pt, step?: number, tone: Tone = "muted", dashed = false): FigureElement => ({ kind: "segment", from, to, ...(dashed && { dashed }), ...opt(step, tone) });
/** A year on a vertical year line, its text to the right. */
const year = (y: number, label: string, step?: number, tone?: Tone): FigureElement => ({ kind: "point", at: [1, y], label, labelAt: "e", ...opt(step, tone) });
const fig = (alt: string, y: [number, number], elements: FigureElement[]): Figure => ({ alt, axes: "none", view: { x: [0, 10], y }, elements });

// ---- C01 Democracy and forms of government --------------------------------------------------------------

/** Idea slide: who holds power (democracy) against how the head of state is chosen (republic or monarchy). */
export const democracyRepublic = fig(
  "A table with two questions. Across: how is the head of state chosen, elected in a republic or inherited in a monarchy. Down: who holds power, elected rulers in a democracy or one ruler with full power. India and the USA are democratic republics, the UK and Japan are democracies with a monarch, and Saudi Arabia is a monarchy where one ruler holds full power",
  [0, 5.3],
  [
    line([0.1, 3.55], [9.9, 3.55]),
    line([0.1, 1.75], [9.9, 1.75]),
    text([6.9, 4.95], "How is the head chosen?", 5, "muted"),
    left([0.05, 3.85], "Who holds power?", 5, "muted"),
    text([5.3, 4.3], "Republic", 4),
    text([5.3, 3.85], "head elected", 4, "muted"),
    text([8.5, 4.3], "Monarchy", 3),
    text([8.5, 3.85], "head inherits", 3, "muted"),
    left([0.05, 2.8], "Democracy", 1),
    left([0.05, 2.35], "elected rulers", 1, "muted"),
    left([0.05, 1.2], "One ruler", 3),
    left([0.05, 0.75], "holds full power", 3, "muted"),
    box([5.3, 2.6], 2.8, "India, USA", 4, "good", 0.9),
    box([8.45, 2.6], 2.8, "UK, Japan", 6, "good", 0.9),
    box([8.45, 1.0], 2.8, "Saudi Arabia", 3, "bad", 0.9),
  ],
);

/** Direct democracy: citizens make the laws; representative: they elect those who do. */
export const directRepresentative = fig(
  "Two flowcharts side by side. Direct democracy: citizens decide the laws themselves, as in Athens, the Swiss Landsgemeinde and India's Gram Sabha. Representative democracy: citizens elect representatives, who make the laws, as India elects MPs",
  [0, 6.2],
  [
    line([5, 0.2], [5, 6.05]),
    text([2.5, 5.85], "Direct", 1),
    box([2.5, 5.0], 2.6, "Citizens", 1),
    arrow([2.5, 4.62], [2.5, 2.58], 1),
    left([2.6, 3.6], "decide", 1, "muted"),
    box([2.5, 2.2], 2.6, "Laws", 1),
    text([2.5, 1.4], "Athens", 1),
    text([2.5, 0.95], "Swiss Landsgemeinde", 2),
    text([2.5, 0.5], "India's Gram Sabha", 5),
    text([7.5, 5.85], "Representative", 3),
    box([7.5, 5.0], 2.6, "Citizens", 3),
    arrow([7.5, 4.62], [7.5, 3.98], 3),
    left([7.6, 4.3], "elect", 3, "muted"),
    box([7.5, 3.6], 3.6, "Representatives", 3),
    arrow([7.5, 3.22], [7.5, 2.58], 3),
    left([7.6, 2.9], "make", 3, "muted"),
    box([7.5, 2.2], 2.6, "Laws", 3),
    text([7.5, 1.4], "India: elects MPs", 4),
  ],
);

/** The four devices of direct democracy, then India's place. */
export const directDevices = fig(
  "A table of the devices of direct democracy: a referendum is a vote on a law; an initiative lets voters propose a law; a recall removes a representative early; a plebiscite is a vote on one big question. Below: India has no recall for MPs or MLAs; Madhya Pradesh allows a recall of some local body heads",
  [0, 5.9],
  [
    box([1.65, 5.3], 3.0, "Referendum", 1, undefined, 0.66),
    left([3.25, 5.3], "a vote on a law", 1),
    box([1.65, 4.4], 3.0, "Initiative", 2, undefined, 0.66),
    left([3.25, 4.4], "voters propose a law", 2),
    box([1.65, 3.5], 3.0, "Recall", 3, undefined, 0.66),
    left([3.25, 3.5], "removes a representative early", 3),
    box([1.65, 2.6], 3.0, "Plebiscite", 4, undefined, 0.66),
    left([3.25, 2.6], "a vote on one big question", 4),
    text([5, 1.55], "India: no recall for MPs or MLAs", 5, "bad"),
    text([5, 0.75], "Madhya Pradesh: recall of local heads", 6, "muted"),
  ],
);

/** Forms of government, with the lesson's examples. */
export const governmentForms = fig(
  "A table of forms of government under the heading Aristotle: one, a few or many rule. Absolute monarchy: Saudi Arabia. Constitutional monarchy: UK, Japan. Aristocracy: a few nobles. Oligarchy: a few rich. Theocracy: religious leaders. Dictatorship: no free elections. Republic: India, USA",
  [0, 6.75],
  [
    text([5, 6.35], "Aristotle: one, a few or many rule", 1),
    box([2.75, 5.6], 5.3, "Absolute monarchy", 2, undefined, 0.6),
    left([5.45, 5.6], "Saudi Arabia", 2),
    box([2.75, 4.82], 5.3, "Constitutional monarchy", 3, undefined, 0.6),
    left([5.45, 4.82], "UK, Japan", 3),
    box([2.75, 4.04], 5.3, "Aristocracy", 4, "muted", 0.6),
    left([5.45, 4.04], "a few nobles", 4),
    box([2.75, 3.26], 5.3, "Oligarchy", 4, "muted", 0.6),
    left([5.45, 3.26], "a few rich", 4),
    box([2.75, 2.48], 5.3, "Theocracy", 5, "muted", 0.6),
    left([5.45, 2.48], "religious leaders", 5),
    box([2.75, 1.7], 5.3, "Dictatorship", 5, "bad", 0.6),
    left([5.45, 1.7], "no free elections", 5),
    box([2.75, 0.92], 5.3, "Republic", 6, "good", 0.6),
    left([5.45, 0.92], "India, USA", 6),
  ],
);

/** The parliamentary system: the executive comes from the legislature and answers to it. */
export const parliamentarySystem = fig(
  "A flowchart of India's parliamentary system. The PM and Council of Ministers are drawn from Parliament, as ministers must be MPs within six months, and answer to the Lok Sabha as one body (Article 75(3)). Above them the President, the nominal executive, acts on their advice (Article 74); they are the real executive. Below: a no-confidence motion makes all of them resign",
  [0, 6.8],
  [
    box([5, 6.2], 2.6, "President", 2, "muted"),
    right([3.55, 6.2], "nominal", 2, "muted"),
    arrow([5, 4.3], [5, 5.82], 3),
    left([5.15, 5.05], "advice, Art. 74", 3, "muted"),
    text([2.6, 4.75], "real executive", 3),
    box([5, 3.9], 6.2, "PM and Council of Ministers", 1),
    arrow([3.4, 1.9], [3.4, 3.5], 1),
    right([3.25, 3.15], "drawn from", 1, "muted"),
    right([3.25, 2.7], "MPs within", 4),
    right([3.25, 2.25], "six months", 4),
    arrow([6.6, 3.5], [6.6, 1.9], 1),
    left([6.75, 3.15], "answers to", 1, "muted"),
    left([6.75, 2.7], "as one body", 5),
    left([6.75, 2.25], "Art. 75(3)", 5),
    box([2.9, 1.5], 3.2, "Parliament", 1),
    box([7.1, 1.5], 3.2, "Lok Sabha", 1),
    text([5, 0.6], "No-confidence motion: all resign", 6, "bad"),
  ],
);

/** The presidential system: President and Congress elected separately. */
export const presidentialSystem = fig(
  "A flowchart of the US presidential system. Voters elect the President, head of state and real executive, for a four-year term, and Congress separately. The cabinet are not members of Congress. Congress has no no-confidence motion, but can remove the President by impeachment. Below: France is semi-presidential, with a President and a PM",
  [0, 6.6],
  [
    box([5, 6.0], 2.4, "Voters", 2),
    arrow([4.2, 5.62], [2.9, 4.62], 2),
    right([3.25, 5.35], "four-year term", 2, "muted"),
    arrow([5.8, 5.62], [7.1, 4.62], 2),
    left([6.75, 5.35], "separately", 2, "muted"),
    box([2.2, 4.2], 2.6, "President", 1),
    text([2.2, 3.5], "head of state", 1, "muted"),
    text([2.2, 3.05], "and real executive", 1, "muted"),
    box([7.8, 4.2], 2.6, "Congress", 2),
    text([7.3, 3.45], "no no-confidence motion", 4, "bad"),
    arrow([6.4, 4.2], [3.6, 4.2], 5, "bad"),
    text([5, 4.55], "impeachment", 5, "bad"),
    box([2.2, 2.1], 2.4, "Cabinet", 3),
    left([3.45, 2.1], "not members of Congress", 3),
    text([5, 0.85], "France: semi-presidential (President + PM)", 6, "muted"),
  ],
);

/** Unitary and federal states. */
export const unitaryFederal = fig(
  "Two diagrams. Unitary, as in the UK and France: the central government gives power to the regions and can take it back. Federal, as in the USA: the constitution divides power between the national government and the states. Below: Article 1 calls India a Union of States, with a strong Centre",
  [0, 6.6],
  [
    left([0.05, 6.25], "Unitary: UK, France", 1),
    box([2.5, 5.2], 4.3, "Central government", 1),
    box([8.0, 5.2], 2.4, "Regions", 1),
    arrow([4.75, 5.4], [6.7, 5.4], 1),
    text([5.72, 5.75], "gives", 1, "muted"),
    arrow([6.7, 5.0], [4.75, 5.0], 1),
    text([5.72, 4.6], "takes back", 1, "muted"),
    left([0.05, 3.75], "Federal: USA", 2),
    box([5, 3.0], 3.0, "Constitution", 2),
    arrow([4.2, 2.62], [3.0, 1.9], 2),
    arrow([5.8, 2.62], [7.2, 1.9], 2),
    left([6.55, 3.0], "divides power", 2, "muted"),
    box([2.6, 1.5], 4.6, "National government", 2),
    box([7.8, 1.5], 2.4, "States", 2),
    text([5, 0.5], "Article 1: Union of States, strong Centre", 3),
  ],
);

/** Each thinker with his idea, one per point. */
export const democracyThinkers = fig(
  "A table of thinkers and their ideas: Montesquieu, separation of powers, 1748; Rousseau, the general will, 1762; Locke, natural rights and consent; Jefferson, the US Declaration of Independence, 1776; Lincoln, government of, by and for the people, 1863",
  [0.3, 5.0],
  [
    box([1.55, 4.4], 2.9, "Montesquieu", 1, undefined, 0.66),
    left([3.05, 4.4], "separation of powers, 1748", 1),
    box([1.55, 3.5], 2.9, "Rousseau", 2, undefined, 0.66),
    left([3.05, 3.5], "general will, 1762", 2),
    box([1.55, 2.6], 2.9, "Locke", 3, undefined, 0.66),
    left([3.05, 2.6], "natural rights, consent", 3),
    box([1.55, 1.7], 2.9, "Jefferson", 4, undefined, 0.66),
    left([3.05, 1.7], "US Declaration, 1776", 4),
    box([1.55, 0.8], 2.9, "Lincoln", 5, undefined, 0.66),
    left([3.05, 0.8], "of, by, for the people, 1863", 5),
  ],
);

/** Separation of powers and the checks each organ holds. */
export const checksBalances = fig(
  "A triangle of the three organs, legislature at the top, executive and judiciary below, with arrows for their checks: the executive's veto on the legislature; the legislature's override, impeachment and no-confidence motion on the executive; the judiciary striking down laws, and judicial review of the executive",
  [0, 6.0],
  [
    box([5, 5.4], 3.0, "Legislature", 1),
    box([1.8, 1.0], 2.4, "Executive", 1),
    box([8.2, 1.0], 2.4, "Judiciary", 1),
    arrow([1.9, 1.45], [3.9, 5.0], 2, "accent"),
    arrow([4.4, 4.98], [2.4, 1.45], 2, "accent"),
    arrow([7.8, 1.45], [5.8, 5.0], 2, "accent"),
    right([2.6, 3.25], "veto", 3),
    left([3.75, 3.2], "override", 3),
    left([7.25, 3.45], "strike down", 3),
    left([7.25, 3.0], "laws", 3),
    arrow([6.9, 1.0], [3.1, 1.0], 5, "accent"),
    text([5, 1.4], "judicial review", 5),
    left([3.5, 2.7], "impeachment", 6),
    left([3.25, 2.2], "no-confidence", 6),
  ],
);

/** Worked example: the two questions for the UK, the USA and India, one row per country. */
export const classifyCountries = fig(
  "A table: for the UK, the head of state is hereditary and the system parliamentary; for the USA, the head of state is elected and the system presidential; for India, the head of state is elected and the system parliamentary",
  [0.6, 4.8],
  [
    text([4.6, 4.4], "Head of state", undefined, "muted"),
    text([8.1, 4.4], "System", undefined, "muted"),
    line([0.1, 4.0], [9.9, 4.0]),
    left([0.1, 3.3], "UK"),
    left([0.1, 2.3], "USA"),
    left([0.1, 1.3], "India"),
    box([4.6, 3.3], 3.0, "hereditary", 1, "muted"),
    box([8.1, 3.3], 3.3, "parliamentary", 2),
    box([4.6, 2.3], 3.0, "elected", 3, "good"),
    box([8.1, 2.3], 3.3, "presidential", 3, "good"),
    box([4.6, 1.3], 3.0, "elected", 4, "good"),
    box([8.1, 1.3], 3.3, "parliamentary", 4),
  ],
);

// ---- C02 The United Nations ---------------------------------------------------------------------------

/** Idea slide: the UN's two main bodies and its agencies. */
export const unFamily = fig(
  "An organisation chart: the United Nations, 1945, based in New York, with the General Assembly, where every state has one vote, and the Security Council of 15 members, five of them permanent with a veto. A dashed line leads to the specialised agencies in Geneva, Paris, Rome, London and Washington",
  [0, 6.2],
  [
    box([5, 5.6], 4.8, "United Nations, 1945", 1),
    left([7.5, 5.6], "New York", 6, "muted"),
    line([4.0, 5.225], [2.4, 4.075], 2),
    box([2.4, 3.7], 3.8, "General Assembly", 2),
    text([2.4, 2.95], "every state: one vote", 2, "muted"),
    line([6.0, 5.225], [7.6, 4.075], 3),
    box([7.6, 3.7], 3.8, "Security Council", 3),
    text([7.6, 2.95], "15 members", 3, "muted"),
    text([7.6, 2.5], "five permanent: veto", 4),
    line([5, 5.225], [5, 1.725], 5, "muted", true),
    box([5, 1.35], 4.8, "Specialised agencies", 5),
    text([5, 0.5], "Geneva, Paris, Rome, London, Washington", 6, "muted"),
  ],
);

/** How the UN began, one stage per point. */
export const unBegins = fig(
  "A flowchart: the League of Nations, which failed to prevent the Second World War; the UN Charter signed at San Francisco on 26 June 1945; the Charter in force on 24 October 1945, kept as UN Day. Below: India signed in 1945 as a founding member; the headquarters is in New York, with offices in Geneva, Vienna and Nairobi",
  [0, 6.2],
  [
    box([2.6, 5.6], 4.2, "League of Nations", 1, "muted"),
    left([4.85, 5.8], "failed to prevent", 1, "bad"),
    left([4.85, 5.38], "the Second World War", 1, "bad"),
    arrow([2.6, 5.2], [2.6, 4.35], 2),
    box([2.6, 3.95], 4.2, "UN Charter signed", 2),
    left([4.85, 4.17], "26 June 1945", 2),
    left([4.85, 3.73], "San Francisco", 2, "muted"),
    arrow([2.6, 3.55], [2.6, 2.86], 3),
    box([2.6, 2.45], 4.2, "Charter in force", 3),
    left([4.85, 2.67], "24 October 1945", 3),
    left([4.85, 2.23], "UN Day", 3, "good"),
    text([5, 1.35], "India signed in 1945: a founding member", 4),
    text([5, 0.6], "HQ New York; offices Geneva, Vienna, Nairobi", 5, "muted"),
  ],
);

/** The six principal organs, as an organisation chart. */
export const sixOrgans = fig(
  "An organisation chart of the six principal organs set up by the UN Charter: the General Assembly of all members, the Security Council of 15, ECOSOC for economic and social work, the Trusteeship Council, suspended in 1994, the ICJ at The Hague, and the Secretariat, the UN's staff",
  [0, 6.4],
  [
    box([5, 5.9], 3.0, "UN Charter", 1),
    line([5, 5.525], [5, 4.6], 2),
    line([4.65, 4.6], [5, 4.6], 2),
    line([5, 4.6], [5.35, 4.6], 3),
    box([2.45, 4.6], 4.4, "General Assembly", 2),
    text([2.45, 3.88], "all members", 2, "muted"),
    box([7.55, 4.6], 4.4, "Security Council", 3),
    text([7.55, 3.88], "15 members", 3, "muted"),
    line([5, 4.6], [5, 2.95], 4),
    line([4.65, 2.95], [5, 2.95], 4),
    line([5, 2.95], [5.35, 2.95], 5),
    box([2.45, 2.95], 4.4, "ECOSOC", 4),
    text([2.45, 2.23], "economic, social", 4, "muted"),
    box([7.55, 2.95], 4.4, "Trusteeship Council", 5, "muted"),
    text([7.55, 2.23], "suspended 1994", 5, "bad"),
    line([5, 2.95], [5, 1.3], 6),
    line([4.65, 1.3], [5.35, 1.3], 6),
    box([2.45, 1.3], 4.4, "ICJ", 6),
    text([2.45, 0.58], "The Hague", 6, "muted"),
    box([7.55, 1.3], 4.4, "Secretariat", 6),
    text([7.55, 0.58], "UN staff", 6, "muted"),
  ],
);

/** The General Assembly's votes and the two choices it makes. */
export const gaVoting = fig(
  "A diagram of the General Assembly, one vote for each state. Important questions need two-thirds, other questions a simple majority, of those present and voting. It elects the non-permanent members of the Security Council, and appoints the Secretary-General on the Council's recommendation",
  [0, 6.4],
  [
    box([5, 3.3], 7.0, "General Assembly: one vote each", 1),
    box([2.5, 5.9], 2.9, "Two-thirds", 2),
    text([2.5, 5.25], "important questions", 2, "muted"),
    text([5, 4.6], "of those present and voting", 2, "muted"),
    box([7.5, 5.9], 3.6, "Simple majority", 3),
    text([7.5, 5.25], "other questions", 3, "muted"),
    arrow([7.0, 2.9], [7.7, 1.42], 4),
    left([7.55, 2.2], "elects", 4, "muted"),
    box([7.5, 1.0], 4.8, "non-permanent members", 4),
    text([7.5, 0.35], "of the Security Council", 4, "muted"),
    arrow([3.0, 2.9], [2.3, 1.42], 5),
    right([2.45, 2.2], "appoints", 5, "muted"),
    box([2.2, 1.0], 4.0, "Secretary-General", 5),
    text([2.2, 0.35], "Council recommends", 5, "muted"),
  ],
);

/** The Security Council's fifteen seats. */
export const securityCouncilSeats = fig(
  "The Security Council's seats: five permanent members, China, France, Russia, the UK and the US, and ten non-permanent seats on two-year terms, drawn as two groups of five elected in alternate years. Below: no re-election straight away; from 1965 the six non-permanent seats were raised to ten",
  [0.4, 6.4],
  [
    text([5, 6.0], "Five permanent members (P5)", 1),
    ...["China", "France", "Russia", "UK", "US"].map((name, i) => box([1 + 2 * i, 5.2], 1.8, name, 1)),
    text([5, 4.25], "Ten non-permanent: two-year terms", 2),
    ...[0, 1, 2, 3, 4].map((i) => seat([0.65 + 0.9 * i, 3.45], 0.75, 0.6, 2, "good")),
    ...[0, 1, 2, 3, 4].map((i) => seat([5.75 + 0.9 * i, 3.45], 0.75, 0.6, 2)),
    text([2.45, 2.65], "five elected one year", 3, "good"),
    text([7.55, 2.65], "five the next year", 3),
    text([5, 1.75], "no re-election straight away", 4, "bad"),
    text([5, 0.85], "from 1965: six seats raised to ten", 5, "muted"),
  ],
);

/** What each kind of vote needs, one row per point. */
export const vetoRules = fig(
  "A table of Security Council voting: a procedural decision needs any 9 of the 15; a substantive decision needs 9 yes with no permanent member voting no; a permanent member's no is a veto and blocks it; a permanent member's abstention is not a veto; a non-permanent member's no is one vote of fifteen; the League's Council needed all to agree",
  [0.4, 5.8],
  [
    box([2.45, 5.25], 4.7, "Procedural decision", 1, undefined, 0.62),
    left([4.95, 5.25], "any 9 of the 15", 1),
    box([2.45, 4.4], 4.7, "Substantive decision", 2, undefined, 0.62),
    left([4.95, 4.4], "9 yes, no P5 voting no", 2),
    box([2.45, 3.55], 4.7, "A P5 member votes no", 3, "bad", 0.62),
    left([4.95, 3.55], "veto: it is blocked", 3, "bad"),
    box([2.45, 2.7], 4.7, "A P5 member abstains", 4, "muted", 0.62),
    left([4.95, 2.7], "not a veto", 4, "good"),
    box([2.45, 1.85], 4.7, "Non-permanent no", 5, "muted", 0.62),
    left([4.95, 1.85], "one vote of fifteen", 5),
    box([2.45, 1.0], 4.7, "League's Council", 6, "muted", 0.62),
    left([4.95, 1.0], "needed all to agree", 6, "muted"),
  ],
);

/** The International Court of Justice and the Secretariat, side by side. */
export const courtSecretariat = fig(
  "Two columns. The ICJ settles disputes, sits at The Hague, has 15 judges on nine-year terms, elected by the General Assembly and the Security Council. The Secretariat, the UN's staff, is headed by the Secretary-General, whom the Council recommends and the Assembly appoints",
  [2.0, 6.25],
  [
    box([2.5, 5.6], 2.0, "ICJ", 1),
    text([2.5, 4.9], "settles disputes", 1, "muted"),
    text([2.5, 4.45], "at The Hague", 2),
    text([2.5, 4.0], "15 judges", 3),
    text([2.5, 3.55], "nine-year terms", 3),
    text([2.5, 2.9], "General Assembly and", 4, "muted"),
    text([2.5, 2.45], "Security Council elect", 4, "muted"),
    box([7.5, 5.6], 4.4, "Secretariat (staff)", 5),
    line([7.5, 5.225], [7.5, 3.975], 5),
    left([7.6, 4.6], "headed by", 5, "muted"),
    box([7.5, 3.6], 4.1, "Secretary-General", 5),
    text([7.5, 2.9], "Council recommends,", 6, "muted"),
    text([7.5, 2.45], "Assembly appoints", 6, "muted"),
  ],
);

/** Specialised agencies by headquarters city. */
export const agencyCities = fig(
  "A table of specialised agencies by headquarters: Geneva, the ILO, set up in 1919, and the WHO; Paris, UNESCO; Rome, the FAO; London, the IMO; Montreal, the ICAO; Washington, D.C., the IMF and the World Bank",
  [0.5, 6.15],
  [
    text([5, 5.75], "Specialised agencies and their HQs", 1),
    box([1.95, 5.0], 3.7, "Geneva", 2, undefined, 0.6),
    left([3.85, 5.0], "ILO (1919)", 2),
    left([7.6, 5.0], "WHO", 3),
    box([1.95, 4.2], 3.7, "Paris", 3, undefined, 0.6),
    left([3.85, 4.2], "UNESCO", 3),
    box([1.95, 3.4], 3.7, "Rome", 4, undefined, 0.6),
    left([3.85, 3.4], "FAO", 4),
    box([1.95, 2.6], 3.7, "London", 4, undefined, 0.6),
    left([3.85, 2.6], "IMO", 4),
    box([1.95, 1.8], 3.7, "Montreal", 5, undefined, 0.6),
    left([3.85, 1.8], "ICAO", 5),
    box([1.95, 1.0], 3.7, "Washington, D.C.", 6, undefined, 0.6),
    left([3.85, 1.0], "IMF, World Bank", 6),
  ],
);

/** Bodies that are not specialised agencies, and the G4. */
export const otherBodies = fig(
  "A table: UNICEF, New York, a fund, not an agency; UNEP, Nairobi, the environment programme; IAEA, Vienna, with its own agreement with the UN; WTO, Geneva, set up in 1995, not a UN agency. Below: the G4, India, Brazil, Germany and Japan, bid for permanent seats; no new seat has been agreed",
  [0.2, 6.0],
  [
    box([2.3, 5.6], 4.4, "UNICEF, New York", 1, undefined, 0.6),
    left([4.6, 5.6], "a fund, not an agency", 1),
    box([2.3, 4.8], 4.4, "UNEP, Nairobi", 2, undefined, 0.6),
    left([4.6, 4.8], "environment programme", 2),
    box([2.3, 4.0], 4.4, "IAEA, Vienna", 3, undefined, 0.6),
    left([4.6, 4.0], "own agreement with UN", 3),
    box([2.3, 3.2], 4.4, "WTO, Geneva", 4, "muted", 0.6),
    left([4.6, 3.2], "1995: not a UN agency", 4, "bad"),
    text([5, 2.25], "G4: bids for permanent seats", 5),
    ...["India", "Brazil", "Germany", "Japan"].map((name, i) => box([1.3 + 2.47 * i, 1.45], 2.2, name, 5, "good", 0.6)),
    text([5, 0.6], "no new seat agreed", 5, "bad"),
  ],
);

/** Worked example: the vote, seat by seat. */
export const vetoWorked = fig(
  "The fifteen seats in the worked example: China and France, permanent members, abstain; Russia, the UK and the US vote yes; eight non-permanent members vote yes and two vote no. Labels: 11 yes, at least nine needed; the 2 no votes are non-permanent, so no veto; the abstentions are no veto; adopted; had France voted no, a veto",
  [0, 6.1],
  [
    text([5, 5.75], "Permanent members (P5)", undefined, "muted"),
    ...(
      [
        ["China", "muted"],
        ["France", "muted"],
        ["Russia", "good"],
        ["UK", "good"],
        ["US", "good"],
      ] as const
    ).map(([name, tone], i) => box([1 + 2 * i, 5.05], 1.75, name, undefined, tone, 0.65)),
    text([5, 4.2], "Non-permanent members", undefined, "muted"),
    ...Array.from({ length: 10 }, (_, i) => seat([0.55 + 0.99 * i, 3.5], 0.75, 0.55, undefined, i < 8 ? "good" : "bad")),
    text([5, 2.65], "11 yes: at least nine needed", 1, "good"),
    text([5, 2.15], "2 no: non-permanent, so no veto", 2, "bad"),
    text([5, 1.65], "China, France abstain: no veto", 3, "muted"),
    text([5, 1.0], "Adopted", 4, "good"),
    text([5, 0.5], "Had France voted no: veto", 4, "bad"),
  ],
);

// ---- C03 India's foreign policy ------------------------------------------------------------------------

/** Idea slide: the years of India's foreign policy, one per point. */
export const foreignPolicyYears = fig(
  "A year line of India's foreign policy: 1947, aims of peace, freedom and development; 1954, Panchsheel; 1961, the Non-Aligned Movement; 1974, Pokhran I; 1991, Look East; 1998, Pokhran II; 2014, Act East",
  [0.2, 6.5],
  [
    text([5, 6.1], "India's foreign policy"),
    line([1, 5.7], [1, 0.4]),
    year(5.4, "1947: peace, freedom, development", 2),
    year(4.6, "1954: Panchsheel", 3),
    year(3.8, "1961: Non-Aligned Movement", 4),
    year(3.0, "1974: Pokhran I", 5),
    year(2.2, "1991: Look East", 6, "good"),
    year(1.4, "1998: Pokhran II", 5),
    year(0.6, "2014: Act East", 6, "good"),
  ],
);

/** Article 51's aims, then its place in the Constitution. */
export const article51 = fig(
  "Article 51 and its aims: promote international peace and security; just, honourable relations between nations; respect for international law and treaties; settling disputes by arbitration. Below: it is a Directive Principle, which no court enforces; India was a founding member of the UN in 1945",
  [0.2, 6.35],
  [
    box([5, 5.9], 3.0, "Article 51", 1),
    box([5, 4.8], 9.4, "Promote international peace and security", 1, "muted", 0.62),
    box([5, 3.95], 9.4, "Just, honourable relations between nations", 2, "muted", 0.62),
    box([5, 3.1], 9.4, "Respect international law and treaties", 2, "muted", 0.62),
    box([5, 2.25], 9.4, "Settle disputes by arbitration", 3, "muted", 0.62),
    text([5, 1.35], "Directive Principle: no court enforces it", 4, "bad"),
    text([5, 0.55], "1945: a founding member of the UN", 5, "good"),
  ],
);

/** Panchsheel's five principles. */
export const panchsheel = fig(
  "Panchsheel, five principles, agreed by India and China on 29 April 1954 on trade and travel with Tibet: 1 territorial integrity and sovereignty; 2 mutual non-aggression; 3 non-interference in internal affairs; 4 equality and mutual benefit; 5 peaceful coexistence. Below: non-aggression is not collective security",
  [0.3, 6.95],
  [
    box([5, 6.45], 6.4, "Panchsheel: five principles", 1),
    text([5, 5.75], "India and China, 29 April 1954", 2),
    text([5, 5.3], "trade and travel with Tibet", 3, "muted"),
    box([5, 4.5], 9.0, "1. Territorial integrity and sovereignty", 4, "good", 0.55),
    box([5, 3.78], 9.0, "2. Mutual non-aggression", 4, "good", 0.55),
    box([5, 3.06], 9.0, "3. Non-interference in internal affairs", 5, "good", 0.55),
    box([5, 2.34], 9.0, "4. Equality and mutual benefit", 5, "good", 0.55),
    box([5, 1.62], 9.0, "5. Peaceful coexistence", 5, "good", 0.55),
    text([5, 0.75], "Non-aggression is not collective security", 6, "bad"),
  ],
);

/** The two Cold War blocs and non-aligned India between them. */
export const coldWarBlocs = fig(
  "The Cold War's two blocs: the US bloc with NATO and the Soviet bloc with the Warsaw Pact. Between and below them, India, non-aligned, joins neither bloc. Below: non-alignment is not neutrality; India opposed colonial rule",
  [0.6, 6.3],
  [
    text([5, 6.0], "Cold War: two blocs", 1),
    box([2.2, 4.8], 3.4, "US bloc", 1),
    text([2.2, 4.1], "NATO", 2, "muted"),
    box([7.8, 4.8], 3.4, "Soviet bloc", 1),
    text([7.8, 4.1], "Warsaw Pact", 2, "muted"),
    box([5, 2.5], 4.3, "India: non-aligned", 3, "good"),
    text([5, 1.85], "joins neither bloc", 3, "muted"),
    text([5, 1.0], "not neutral: it opposed colonial rule", 4),
  ],
);

/** From Panchsheel to Bandung to the NAM, with the NAM's founders. */
export const bandungNam = fig(
  "Left, in order of years: 1954 Panchsheel, taken into 1955 Bandung, then 1961 NAM at Belgrade. Right, the founders of NAM: Nehru, India; Tito, Yugoslavia; Nasser, Egypt; Sukarno, Indonesia; Nkrumah, Ghana. Below: a movement, not a third bloc",
  [0, 5.85],
  [
    box([2.25, 4.7], 4.3, "1954: Panchsheel", 2, "muted"),
    arrow([2.25, 4.32], [2.25, 3.58], 2),
    left([2.4, 3.95], "taken in", 2, "muted"),
    box([2.25, 3.2], 4.3, "1955: Bandung", 1),
    line([2.25, 2.85], [2.25, 2.05], 3),
    box([2.25, 1.7], 4.3, "1961: NAM, Belgrade", 3),
    text([7.45, 5.45], "Founders of NAM", 4),
    ...["Nehru: India", "Tito: Yugoslavia", "Nasser: Egypt", "Sukarno: Indonesia", "Nkrumah: Ghana"].map((name, i) =>
      box([7.45, 4.7 - 0.75 * i], 4.8, name, 4, "good", 0.6),
    ),
    text([5, 0.6], "a movement, not a third bloc", 5),
  ],
);

/** Each war and the agreement after it. */
export const warsAgreements = fig(
  "A flowchart of wars and agreements: the 1962 war with China, ended by China's own ceasefire; the 1965 war with Pakistan, then Tashkent, 1966; the Soviet treaty of August 1971, with India still non-aligned; the 1971 war with Pakistan, then Simla, 1972, and bilateral talks",
  [0.5, 6.1],
  [
    box([2.2, 5.6], 4.2, "1962 war: China", 1, "bad"),
    arrow([4.35, 5.6], [5.15, 5.6], 1),
    box([7.55, 5.6], 4.7, "China's own ceasefire", 1),
    box([2.2, 4.5], 4.2, "1965 war: Pakistan", 2, "bad"),
    arrow([4.35, 4.5], [5.15, 4.5], 2),
    box([7.55, 4.5], 4.7, "Tashkent, 1966", 2, "good"),
    box([7.3, 3.4], 5.1, "Aug 1971: Soviet treaty", 3),
    text([7.3, 2.7], "India: still non-aligned", 4, "muted"),
    box([2.2, 1.7], 4.2, "1971 war: Pakistan", 5, "bad"),
    arrow([4.35, 1.7], [5.15, 1.7], 5),
    box([7.55, 1.7], 4.7, "Simla, 1972", 5, "good"),
    text([7.55, 0.95], "bilateral talks", 6, "muted"),
  ],
);

/** India's nuclear tests and treaties, then its doctrine. */
export const nuclearPolicy = fig(
  "A year line: 1968, the NPT, which India has not signed; 1974, Pokhran I, a peaceful nuclear explosion; 1996, the CTBT, not signed; 1998, Pokhran II and nuclear weapons. Below: the doctrine of no first use, retaliation after a nuclear attack, with the option of a reply to a major chemical or biological attack",
  [0.4, 6.3],
  [
    line([1, 6.0], [1, 2.9]),
    year(5.6, "1968: NPT, India has not signed", 5, "bad"),
    year(4.8, "1974: Pokhran I, peaceful explosion", 1),
    year(4.0, "1996: CTBT, not signed", 6, "bad"),
    year(3.2, "1998: Pokhran II; nuclear weapons", 2),
    box([5, 2.0], 3.4, "No first use", 3, "good"),
    text([5, 1.3], "retaliation after a nuclear attack", 4),
    text([5, 0.85], "option vs major chemical/biological attack", 4, "muted"),
  ],
);

/** The Gujral Doctrine, then Look East to Act East. */
export const neighboursEast = fig(
  "Top: the Gujral Doctrine, 1996 to 1997: India helps its smaller neighbours without reciprocity. Bottom: 1991, Look East under P. V. Narasimha Rao, with ASEAN and South-East Asia, became 2014, Act East, across the Asia-Pacific and linking India's North-East",
  [1.5, 6.55],
  [
    text([5, 6.2], "Gujral Doctrine, 1996 to 1997", 1),
    box([1.8, 5.4], 2.4, "India", 2),
    arrow([3.1, 5.4], [5.15, 5.4], 2),
    text([4.1, 5.0], "helps", 2, "muted"),
    box([7.4, 5.4], 4.3, "smaller neighbours", 2),
    text([4.1, 4.5], "without reciprocity", 2, "good"),
    box([2.4, 3.2], 3.9, "1991: Look East", 3),
    text([2.4, 2.5], "P. V. Narasimha Rao", 3, "muted"),
    text([2.4, 2.05], "ASEAN, South-East Asia", 4),
    arrow([4.45, 3.2], [5.6, 3.2], 5),
    box([7.5, 3.2], 3.6, "2014: Act East", 5, "good"),
    text([7.5, 2.5], "Asia-Pacific", 5, "muted"),
    text([7.5, 2.05], "India's North-East link", 6),
  ],
);

/** The four groupings, one row each. */
export const groupings = fig(
  "A table of groupings: SAARC, founded at Dhaka in 1985, secretariat in Kathmandu; BIMSTEC, Bangkok Declaration 1997, Bay of Bengal states; BRICS, Brazil, Russia, India and China, South Africa joining in 2010; the Quad, India, the US, Japan and Australia, not a military alliance",
  [0.3, 5.3],
  [
    box([1.4, 4.75], 2.6, "SAARC", 1, undefined, 0.8),
    left([2.75, 4.99], "founded at Dhaka, 1985", 1),
    left([2.75, 4.51], "secretariat: Kathmandu", 2, "muted"),
    box([1.4, 3.5], 2.6, "BIMSTEC", 3, undefined, 0.8),
    left([2.75, 3.74], "Bangkok Declaration, 1997", 3),
    left([2.75, 3.26], "Bay of Bengal states", 3, "muted"),
    box([1.4, 2.25], 2.6, "BRICS", 4, undefined, 0.8),
    left([2.75, 2.49], "Brazil, Russia, India, China", 4),
    left([2.75, 2.01], "South Africa joined 2010", 4, "muted"),
    box([1.4, 1.0], 2.6, "Quad", 5, undefined, 0.8),
    left([2.75, 1.24], "India, US, Japan, Australia", 5),
    left([2.75, 0.76], "not a military alliance", 6, "bad"),
  ],
);

/** Worked example: SAARC and BIMSTEC inside India's region, BRICS outside it. */
export const regionalGroups = fig(
  "An oval for India's region holds SAARC, South Asia, and BIMSTEC, the Bay of Bengal. Outside it, BRICS: Brazil, Russia, India, China and South Africa, on several continents",
  [0.5, 5.5],
  [
    { kind: "ellipse", centre: [3.2, 3.0], rx: 3.15, ry: 2.3, tone: "muted" },
    text([3.2, 4.75], "India's region", undefined, "muted"),
    box([3.2, 3.6], 4.0, "SAARC: South Asia", 1, "good"),
    box([3.2, 2.35], 5.0, "BIMSTEC: Bay of Bengal", 2, "good"),
    box([8.1, 3.6], 2.4, "BRICS", 3),
    text([8.1, 2.85], "Brazil, Russia,", 3),
    text([8.1, 2.4], "India, China,", 3),
    text([8.1, 1.95], "South Africa", 3),
    text([8.0, 4.45], "several continents", 4, "bad"),
  ],
);
