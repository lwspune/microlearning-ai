import type { Concept } from "../../../types.ts";
import * as F from "../figures.ts";

const t = String.raw;

export const c01: Concept = {
  id: "C01",
  status: "approved",
  hook: {
    prompt: t`Every order of the Government of India is issued in the President's name. Does the President decide them all?`,
    reveal: t`No. Article 77 puts the government's actions in the President's name, but the President acts on the advice of the Council of Ministers, headed by the Prime Minister. The ministers decide; the President is the head in name.`,
  },
  explanation: {
    intuition: [
      t`India has two heads: the **President** is head of the State, and the Prime Minister heads the government.`,
      t`The **head of the State** is the country's formal head, in whose name the government acts.`,
      t`Like the British monarch, the President is a head in name, who acts on the ministers' advice.`,
      t`The people do not vote for the President directly: their elected **MPs** (members of Parliament) and **MLAs** (state Assembly members) do.`,
      t`Orders, appointments and treaties are all made in the President's name.`,
      t`The President can also make a temporary law, pardon a convict, and be removed by Parliament.`,
    ],
    figure: F.twoHeads,
    formal: [
      {
        title: "Electing the President",
        figure: F.presidentElection,
        points: [
          t`An **electoral college** is a body of voters set up for one election; it elects the President.`,
          t`Article 54: it has the elected members of both Houses of Parliament and of every state Legislative Assembly.`,
          t`Since the 70th Amendment (1992), the elected members of the Delhi and Puducherry Assemblies vote too.`,
          t`Nominated members of either House, and members of state Legislative Councils, have no vote.`,
          t`Article 55: they vote by proportional representation, through **single transferable vote** (ranking the candidates), by secret ballot.`,
          t`Each vote is weighted, so that the states together and Parliament carry equal weight.`,
        ],
      },
      {
        title: "Eligibility, nomination and term",
        points: [
          t`Article 58: a candidate must be a citizen of India, at least 35, and qualified to join the Lok Sabha.`,
          t`A candidate must not hold an **office of profit** under any government; the posts of President, Vice-President, Governor and minister do not count.`,
          t`A nomination needs 50 electors to propose it and 50 to second it.`,
          t`Those numbers come from Parliament's election law of 1952 (as amended in 1997), not from the Constitution.`,
          t`Article 59: a sitting MP or MLA may be elected, but vacates that seat on the day of taking office.`,
          t`Article 56: the term is five years from taking office; Article 57 allows re-election.`,
        ],
      },
      {
        title: "A head in name",
        figure: F.adviceLoop,
        points: [
          t`Article 53: the executive power of the Union, the power to govern, is vested in the President.`,
          t`Article 74: a Council of Ministers, headed by the Prime Minister, aids and advises the President.`,
          t`The 42nd Amendment (1976) made the President bound to act on that advice.`,
          t`The 44th Amendment (1978) lets the President send the advice back once, to be reconsidered.`,
          t`After that, the President must act on the advice as given again.`,
          t`So real power lies with the ministers: the President cannot drop a minister the Prime Minister wants to keep.`,
        ],
      },
      {
        title: "Ordinances: Article 123",
        figure: F.ordinanceTimeline,
        points: [
          t`An **ordinance** is a temporary law the President makes when Parliament cannot pass one in time.`,
          t`It can be made only when at least one House is not in session, and quick action is needed.`,
          t`It has the force of an Act, but only on matters Parliament can make laws on.`,
          t`Like the President's other powers, it is used on the Council of Ministers' advice.`,
          t`It lapses six weeks after Parliament reassembles, unless Parliament replaces it with an Act first.`,
          t`Both Houses may reject it sooner, and the President may withdraw it at any time.`,
        ],
      },
      {
        title: "Pardons: Article 72",
        figure: F.pardonPresident,
        points: [
          t`A **pardon** frees a convict from both the sentence and the conviction; Article 72 also lets the President reduce a sentence or put it off.`,
          t`The power covers sentences passed by a **court martial** (a military court).`,
          t`It covers offences against laws on matters within the Union's executive power.`,
          t`It covers every case in which the sentence is death.`,
          t`A Governor's power, under Article 161, covers offences against laws within the state's executive power, but not court-martial sentences.`,
          t`Mercy petitions are decided on the ministers' advice, even after the Supreme Court has upheld the sentence.`,
        ],
      },
      {
        title: "Impeachment: Article 61",
        figure: F.impeachment,
        points: [
          t`**Impeachment** is the process by which Parliament removes a President before the term ends.`,
          t`Its only ground is 'violation of the Constitution'.`,
          t`Either House may bring the charge; at least a quarter of its total members must sign the resolution.`,
          t`At least 14 days' written notice must be given before the resolution is moved.`,
          t`That House must pass it by two-thirds of its total membership; the other House then investigates the charge.`,
          t`If the other House also passes it by two-thirds of its total membership, the President is removed.`,
        ],
      },
      {
        title: "Impeachment is not election",
        figure: F.electionVsImpeachment,
        points: [
          t`Only Parliament impeaches: state MLAs, who help elect the President, take no part.`,
          t`Nominated MPs, who cannot vote in the election, do vote on impeachment.`,
          t`A Supreme Court judge is removed for 'proved misbehaviour or incapacity'; the President's ground is different.`,
          t`The Vice-President is removed another way: the Rajya Sabha starts it and the Lok Sabha agrees.`,
        ],
      },
      {
        title: "Emergencies, defence and treaties",
        figure: F.emergencies,
        points: [
          t`The President proclaims emergencies: national (Article 352), in a state (Article 356) and financial (Article 360).`,
          t`Since the 44th Amendment, a National Emergency needs the Union Cabinet's decision in writing.`,
          t`None is declared on the President's own: each rests on the ministers' advice.`,
          t`Article 53: the President is supreme commander of the defence forces, but that command is regulated by Parliament's laws.`,
          t`Treaties with other countries are negotiated and signed in the President's name by the government.`,
        ],
      },
    ],
    worked: {
      prompt: t`A 52-year-old Indian citizen, a sitting MLA of Kerala, wins the presidential election. Was this person eligible, what happens to the Assembly seat, and how long is the term?`,
      steps: [
        t`Article 58 asks for a citizen, at least 35, qualified for the Lok Sabha: a 52-year-old citizen qualifies.`,
        t`Being an MLA is no bar, and as an elected MLA this person could even vote in the election.`,
        t`Article 59: the Assembly seat is vacated on the day this person takes office as President.`,
        t`Article 56 gives a five-year term from that day, and Article 57 allows standing again.`,
      ],
      answer: t`Eligible; the seat falls vacant on taking office; the term is five years, and re-election is allowed.`,
    },
    visualSpec: t`A board of the President's powers: tapping ordinance, pardon or emergency shows its article and who really decides it.`,
  },
  misconceptions: [
    {
      id: "C01-M1",
      mistake: "Thinks the people elect the President directly, as they elect the Lok Sabha.",
      remediation: "The President is elected indirectly, by an electoral college of the elected MPs and the elected MLAs.",
      fallback: { kind: "none" },
    },
    {
      id: "C01-M2",
      mistake: "Gives the President the Vice-President's rules: elected by Parliament alone, removed by a resolution the Rajya Sabha starts.",
      remediation: "Elected MLAs also elect the President, and either House may start impeachment. Election by Parliament alone, and removal started in the Rajya Sabha, are the Vice-President's rules.",
      fallback: { kind: "none" },
    },
    {
      id: "C01-M3",
      mistake: "Thinks every legislator votes for the President, nominated members and Legislative Council members included.",
      remediation: "Only elected members vote: the nominated members of either House and the members of state Legislative Councils have no vote.",
      fallback: { kind: "none" },
    },
    {
      id: "C01-M4",
      mistake: "Thinks the President is the real executive, who uses powers by personal judgement.",
      remediation: "The President acts on the Council of Ministers' advice (Article 74), in ordinances, pardons, dismissing ministers and the rest. The ministers decide.",
      fallback: { kind: "ext", topic: "The parliamentary system (The Indian Constitution)" },
    },
    {
      id: "C01-M5",
      mistake: "Thinks the President must act on the ministers' advice at once, with no chance to question it.",
      remediation: "Since the 44th Amendment (1978), the President may send the advice back once for reconsideration, then must act on it.",
      fallback: { kind: "none" },
    },
    {
      id: "C01-M6",
      mistake: "Thinks the President can keep returning the ministers' advice, like a veto.",
      remediation: "The President may send the advice back only once. If the ministers give it again, the President must act on it.",
      fallback: { kind: "none" },
    },
    {
      id: "C01-M7",
      mistake: "Thinks the President can make an ordinance at any time, even while Parliament is sitting.",
      remediation: "An ordinance can be made only when at least one House is not in session. When both are sitting, Parliament makes the law itself.",
      fallback: { kind: "none" },
    },
    {
      id: "C01-M8",
      mistake: "Counts an ordinance's life as six months from the day it is issued.",
      remediation: "An ordinance lapses six weeks after Parliament reassembles, unless Parliament passes an Act to replace it first. The clock starts when Parliament meets, not on the day of issue.",
      fallback: { kind: "none" },
    },
    {
      id: "C01-M9",
      mistake: "Gives the President a judge's ground for removal: proved misbehaviour or incapacity.",
      remediation: "The President's only ground for impeachment is 'violation of the Constitution'. 'Proved misbehaviour or incapacity' is the ground for removing a judge.",
      fallback: { kind: "none" },
    },
    {
      id: "C01-M10",
      mistake: "Thinks the MLAs who elect the President also vote on impeachment.",
      remediation: "Only Parliament impeaches the President. State MLAs help elect the President but take no part in impeachment.",
      fallback: { kind: "none" },
    },
    {
      id: "C01-M11",
      mistake: "Thinks a Governor's power of pardon is as wide as the President's.",
      remediation: "A Governor cannot pardon a court-martial sentence; the President can (Article 72). A Governor's power covers offences against laws within the state's executive power.",
      fallback: { kind: "none" },
    },
    {
      id: "C01-M12",
      mistake: "Thinks a sentence upheld by the Supreme Court can no longer be pardoned.",
      remediation: "The President's power of pardon works after the courts are done: it covers every death sentence, even one the Supreme Court has upheld.",
      fallback: { kind: "none" },
    },
  ],
  items: [
    {
      id: "C01-Q1",
      source: { kind: "pyqvault-practice", ref: "nda/government-structure-parliament-judiciary-and-constitutional-bodies/practice 03a31465" },
      stem: t`Under Article 54 of the Constitution, the President of India is elected by`,
      verify: { kind: "value", inputs: {  }, params: { q: "elect" } },
      options: [
        { key: "A", text: t`the people of India, by direct vote, as the Lok Sabha is`, correct: false, misconceptionId: "C01-M1", value: "direct_vote" },
        { key: "B", text: t`the elected members of Parliament and of the state Legislative Assemblies`, correct: true, value: "elected_mps_mlas" },
        { key: "C", text: t`the members of both Houses of Parliament, and no one else`, correct: false, misconceptionId: "C01-M2", value: "parliament_only" },
        { key: "D", text: t`all members of Parliament and of every state legislature, nominated members included`, correct: false, misconceptionId: "C01-M3", value: "all_legislators" },
      ],
      solution: {
        steps: [
          t`Article 54: the electoral college has the elected members of both Houses of Parliament and of the state Legislative Assemblies.`,
          t`Elected members of the Delhi and Puducherry Assemblies vote too.`,
          t`Nominated members and Legislative Council members have no vote, and the people do not vote directly.`,
        ],
      },
    },
    {
      id: "C01-Q2",
      source: { kind: "authored" },
      stem: t`Under Article 74, when the Council of Ministers gives the President its advice, the President`,
      verify: { kind: "value", inputs: {  }, params: { q: "advice" } },
      options: [
        { key: "A", text: t`may send it back once, then act on personal judgement if still not satisfied`, correct: false, misconceptionId: "C01-M4", value: "own_judgement" },
        { key: "B", text: t`must act on it at once, with no right to send it back`, correct: false, misconceptionId: "C01-M5", value: "no_return" },
        { key: "C", text: t`may keep sending it back until the ministers change it`, correct: false, misconceptionId: "C01-M6", value: "return_endlessly" },
        { key: "D", text: t`must act on it, but may send it back once for review`, correct: true, value: "bound_return_once" },
      ],
      solution: {
        steps: [
          t`Article 74 binds the President to act on the Council of Ministers' advice.`,
          t`Since the 44th Amendment, the President may send the advice back once for reconsideration.`,
          t`If the ministers give the advice again, the President must act on it.`,
        ],
      },
    },
    {
      id: "C01-Q3",
      source: { kind: "pyqvault-practice", ref: "nda/government-structure-parliament-judiciary-and-constitutional-bodies/practice 8926863b" },
      stem: t`Which one of the following statements about an ordinance issued by the President under Article 123 is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "ordinance" } },
      options: [
        { key: "A", text: t`It can be issued even on a day when both Houses are in session.`, correct: false, misconceptionId: "C01-M7", value: "while_sitting" },
        { key: "B", text: t`It stays in force for six months from the day it is issued.`, correct: false, misconceptionId: "C01-M8", value: "six_months_issue" },
        { key: "C", text: t`It lapses six weeks after Parliament reassembles, unless an Act replaces it first.`, correct: true, value: "six_weeks_reassembly" },
        { key: "D", text: t`The President issues it on personal judgement, without the ministers' advice.`, correct: false, misconceptionId: "C01-M4", value: "ord_own_judgement" },
      ],
      solution: {
        steps: [
          t`An ordinance can be made only when at least one House is not in session, on the ministers' advice.`,
          t`Its clock starts when Parliament reassembles: six weeks later it lapses, unless an Act of Parliament has replaced it.`,
        ],
      },
    },
    {
      id: "C01-Q4",
      source: { kind: "pyqvault-practice", ref: "nda/government-structure-parliament-judiciary-and-constitutional-bodies/practice 051ef072" },
      stem: t`Which one of the following statements about impeaching the President under Article 61 is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "impeach" } },
      options: [
        { key: "A", text: t`Either House of Parliament may bring the charge.`, correct: true, value: "either_house" },
        { key: "B", text: t`Only the Rajya Sabha may start it; the Lok Sabha then agrees.`, correct: false, misconceptionId: "C01-M2", value: "rs_starts" },
        { key: "C", text: t`The charge must be proved misbehaviour or incapacity.`, correct: false, misconceptionId: "C01-M9", value: "misbehaviour" },
        { key: "D", text: t`The elected MLAs of the states vote on it too.`, correct: false, misconceptionId: "C01-M10", value: "mlas_vote" },
      ],
      solution: {
        steps: [
          t`Article 61: either House may bring the charge, of violating the Constitution.`,
          t`Only the two Houses of Parliament vote on it; state MLAs take no part.`,
          t`Starting removal in the Rajya Sabha is the Vice-President's rule, and proved misbehaviour is a judge's ground.`,
        ],
      },
    },
    {
      id: "C01-Q5",
      source: { kind: "pyqvault-practice", ref: "nda/government-structure-parliament-judiciary-and-constitutional-bodies/practice d20d6cdc" },
      stem: t`Which one of the following statements about the power of pardon is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "pardon" } },
      options: [
        { key: "A", text: t`The President decides mercy petitions alone, without the ministers' advice.`, correct: false, misconceptionId: "C01-M4", value: "mercy_own_judgement" },
        { key: "B", text: t`The President can pardon a sentence passed by a court martial.`, correct: true, value: "court_martial_president" },
        { key: "C", text: t`A state Governor's power of pardon is as wide as the President's.`, correct: false, misconceptionId: "C01-M11", value: "governor_court_martial" },
        { key: "D", text: t`No one can pardon a death sentence that the Supreme Court has upheld.`, correct: false, misconceptionId: "C01-M12", value: "no_pardon_after_sc" },
      ],
      solution: {
        steps: [
          t`Article 72 lets the President pardon court-martial sentences; a Governor's power does not reach them.`,
          t`The President decides on the ministers' advice, even after the Supreme Court has upheld a sentence.`,
        ],
      },
    },
    {
      id: "C01-Q6",
      source: { kind: "pyqvault-practice", ref: "nda/government-structure-parliament-judiciary-and-constitutional-bodies/practice 0d9b7e7a" },
      stem: t`Which one of the following statements about the President of India is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "mixed" } },
      options: [
        { key: "A", text: t`The President can drop any minister on the President's own judgement.`, correct: false, misconceptionId: "C01-M4", value: "dismiss_minister" },
        { key: "B", text: t`Like a Supreme Court judge, the President is removed for proved misbehaviour.`, correct: false, misconceptionId: "C01-M9", value: "removed_misbehaviour" },
        { key: "C", text: t`Nominated members of Parliament vote in the election of the President.`, correct: false, misconceptionId: "C01-M3", value: "nominated_vote" },
        { key: "D", text: t`A National Emergency is proclaimed only on the Union Cabinet's written advice.`, correct: true, value: "cabinet_writing" },
      ],
      solution: {
        steps: [
          t`Since the 44th Amendment, a National Emergency needs the Union Cabinet's written decision.`,
          t`Nominated MPs have no vote in the election, and ministers are dismissed only on the Prime Minister's advice.`,
          t`The President's ground for impeachment is violation of the Constitution, not proved misbehaviour.`,
        ],
      },
    },
  ],
};
