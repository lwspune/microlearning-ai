import type { Concept } from "../../../types.ts";
import * as F from "../figures.ts";

const t = String.raw;

export const c02: Concept = {
  id: "C02",
  status: "approved",
  hook: {
    prompt: t`In 1969 President Zakir Husain died in office. For some weeks later that year, the Chief Justice of India acted as President. Why not the Vice-President?`,
    reveal: t`The Vice-President, V. V. Giri, did act as President at first. He then resigned to contest the presidential election, which he won. With both offices empty, a law of Parliament let the Chief Justice act.`,
  },
  explanation: {
    intuition: [
      t`The **Vice-President** of India comes next to the President in rank.`,
      t`The Vice-President's everyday job is to chair the Rajya Sabha.`,
      t`The other job is to stand in for the President when the office falls empty, or the President is absent or ill.`,
      t`Only Parliament elects the Vice-President: the state legislatures take no part.`,
      t`Removal is easier than the President's impeachment: the Rajya Sabha starts it and the Lok Sabha agrees.`,
      t`The US Vice-President also presides over the US Senate, but becomes President on a vacancy; India's only acts as President.`,
    ],
    figure: F.vpRoles,
    formal: [
      {
        title: "Electing the Vice-President",
        figure: F.vpElection,
        points: [
          t`Article 66: an **electoral college** (a body of voters for one election) of all members of both Houses elects the Vice-President.`,
          t`Nominated members of Parliament vote too, along with the elected members.`,
          t`Members of the state legislatures have no vote in this election.`,
          t`The vote is by proportional representation, through **single transferable vote** (ranking the candidates), by secret ballot.`,
          t`The Election Commission conducts the election.`,
          t`Article 71: the Supreme Court decides any dispute about the election, and its decision is final.`,
        ],
      },
      {
        title: "Who can be Vice-President",
        points: [
          t`Article 66: a candidate must be a citizen of India, at least 35, and qualified for election to the Rajya Sabha.`,
          t`So 35 is the least age, though a Rajya Sabha member may be 30.`,
          t`A candidate must not hold an **office of profit**; the posts of minister, President, Vice-President and Governor do not count.`,
          t`The Vice-President cannot be a member of either House of Parliament or of a state legislature.`,
          t`An MP or MLA who is elected vacates that seat on the day of taking office as Vice-President.`,
        ],
      },
      {
        title: "Term of office: Article 67",
        points: [
          t`The term is five years from the day the Vice-President takes office.`,
          t`The Constitution sets no limit on the number of terms, so a Vice-President may be re-elected.`,
          t`A Vice-President may resign at any time, by a letter addressed to the President.`,
          t`After five years, the Vice-President stays in office until the successor takes office.`,
        ],
      },
      {
        title: "Removal: Article 67(b)",
        figure: F.vpRemoval,
        points: [
          t`A resolution to remove the Vice-President can be moved only in the Rajya Sabha.`,
          t`At least 14 days' notice must be given before it is moved.`,
          t`It must pass by a majority of all the Rajya Sabha's then members, called an **effective majority**.`,
          t`The Lok Sabha must then agree to it; a simple majority of those voting is enough.`,
          t`The Constitution names no ground for removal, and there is no formal impeachment.`,
          t`While it is being considered, the Vice-President may speak in the Rajya Sabha, but does not preside or vote.`,
        ],
      },
      {
        title: "Chairman of the Rajya Sabha",
        figure: F.vpChairman,
        points: [
          t`Article 64: the Vice-President is **ex officio** Chairman of the Rajya Sabha: Chairman because of holding the office.`,
          t`The Chairman presides over the Rajya Sabha but is not one of its members.`,
          t`The Chairman does not vote at first, but gives a **casting vote** when the votes are tied.`,
          t`The Vice-President is paid as Chairman of the Rajya Sabha.`,
          t`The Rajya Sabha elects a Deputy Chairman, who presides when the Chairman's office is vacant.`,
        ],
      },
      {
        title: "Acting as President: Article 65",
        figure: F.vpActing,
        points: [
          t`If the President's office falls vacant, by death, resignation or removal, the Vice-President acts as President.`,
          t`That lasts until a newly elected President takes office.`,
          t`Article 62: that election must be held within six months of the vacancy.`,
          t`The Vice-President also acts when the President is absent or ill, until the President returns to duty.`,
          t`Meanwhile the Vice-President has the President's powers and pay, and does not chair the Rajya Sabha.`,
          t`The Deputy Chairman presides over the Rajya Sabha during that time.`,
        ],
      },
      {
        title: "When the Vice-President's office falls vacant",
        points: [
          t`If the Vice-President dies, resigns or is removed, no one acts as Vice-President.`,
          t`Article 68: the election to fill it is held as soon as possible; no time limit is fixed.`,
          t`When a term is ending, the election must be completed before the term ends.`,
          t`The person elected serves a full five-year term, not the rest of the old one.`,
          t`Meanwhile the Deputy Chairman presides over the Rajya Sabha.`,
        ],
      },
      {
        title: "President and Vice-President compared",
        figure: F.presidentVsVp,
        points: [
          t`Electors: for the President, elected MPs and MLAs; for the Vice-President, all MPs, nominated ones included.`,
          t`Qualified for: the Lok Sabha (President); the Rajya Sabha (Vice-President).`,
          t`Removal of the President: impeachment for violating the Constitution, started in either House.`,
          t`Removal of the Vice-President: a Rajya Sabha resolution that the Lok Sabha agrees to, with no ground named.`,
          t`A vacancy is filled within six months for the President, as soon as possible for the Vice-President.`,
          t`The President resigns by writing to the Vice-President; the Vice-President writes to the President.`,
        ],
      },
    ],
    worked: {
      prompt: t`A 48-year-old nominated member of the Rajya Sabha is elected Vice-President. Could this member vote in the election, what happens to the Rajya Sabha seat, and who decides a dispute about the result?`,
      steps: [
        t`Article 66: all members of both Houses elect the Vice-President, nominated members included, so this member could vote.`,
        t`The member is a citizen over 35; if also qualified for election to the Rajya Sabha, the member could stand.`,
        t`The Vice-President cannot be a member of either House, so the seat falls vacant on taking office.`,
        t`Article 71: a dispute about the election goes to the Supreme Court, whose decision is final.`,
      ],
      answer: t`Yes, the member could vote; the seat falls vacant on taking office; the Supreme Court decides a dispute.`,
    },
    visualSpec: t`Two side-by-side cards, President and Vice-President: tapping a row (electors, qualification, removal, vacancy) shows how the two differ.`,
  },
  misconceptions: [
    {
      id: "C02-M1",
      mistake: "Copies the President's election rules onto the Vice-President: thinks state MLAs vote, and a candidate must be fit for the Lok Sabha.",
      remediation: "Only the members of Parliament elect the Vice-President, and a candidate must be qualified for the Rajya Sabha. MLAs voting and Lok Sabha qualification are the President's rules.",
      fallback: { kind: "none" },
    },
    {
      id: "C02-M2",
      mistake: "Thinks nominated MPs have no vote in the Vice-President's election, as in the President's.",
      remediation: "All members of both Houses elect the Vice-President, nominated members included. It is the President's election that leaves nominated members out.",
      fallback: { kind: "none" },
    },
    {
      id: "C02-M3",
      mistake: "Treats the Vice-President like the Speaker: a member of the Rajya Sabha, chosen and removed by it alone, on a member's six-year term.",
      remediation: "The Vice-President chairs the Rajya Sabha but is not its member: all MPs elect the Vice-President for five years, a member who wins gives up the seat, and the Lok Sabha must agree to a removal.",
      fallback: { kind: "none" },
    },
    {
      id: "C02-M4",
      mistake: "Thinks the Vice-President is impeached like the President, for violating the Constitution.",
      remediation: "The Vice-President is not impeached, and the Constitution names no ground. A Rajya Sabha resolution that the Lok Sabha agrees to removes the Vice-President.",
      fallback: { kind: "none" },
    },
    {
      id: "C02-M5",
      mistake: "Thinks the resolution to remove the Vice-President starts in the Lok Sabha, the House the people elect.",
      remediation: "A resolution to remove the Vice-President can be moved only in the Rajya Sabha, the House the Vice-President chairs. The Lok Sabha then agrees to it.",
      fallback: { kind: "none" },
    },
    {
      id: "C02-M6",
      mistake: "Swaps the two vacancy rules: thinks a Vice-President's vacancy must be filled within six months, and the President's has no time limit.",
      remediation: "A vacancy in the President's office must be filled within six months (Article 62). A vacancy in the Vice-President's office is filled as soon as possible, with no time limit (Article 68).",
      fallback: { kind: "none" },
    },
    {
      id: "C02-M7",
      mistake: "Thinks the Deputy Chairman of the Rajya Sabha becomes Vice-President when that office falls vacant.",
      remediation: "No one acts as Vice-President. The Deputy Chairman only presides over the Rajya Sabha until a new Vice-President is elected.",
      fallback: { kind: "none" },
    },
    {
      id: "C02-M8",
      mistake: "Thinks whoever fills a vacancy only finishes the old term, as the US Vice-President finishes the President's term.",
      remediation: "A President or Vice-President elected to fill a vacancy gets a full five-year term. Until a new President takes office, the Vice-President only acts as President.",
      fallback: { kind: "none" },
    },
    {
      id: "C02-M9",
      mistake: "Reads the Constitution's silence as a bar: thinks a Vice-President can serve only one term.",
      remediation: "The Constitution sets no limit on a Vice-President's terms, so a Vice-President may be re-elected.",
      fallback: { kind: "none" },
    },
    {
      id: "C02-M10",
      mistake: "Thinks the Vice-President, while acting as President, goes on chairing the Rajya Sabha.",
      remediation: "While acting as President, the Vice-President does not chair the Rajya Sabha (Article 64). The Deputy Chairman presides meanwhile.",
      fallback: { kind: "none" },
    },
  ],
  items: [
    {
      id: "C02-Q1",
      source: { kind: "pyqvault-practice", ref: "nda/government-structure-parliament-judiciary-and-constitutional-bodies/practice a7c21efd" },
      stem: t`Under Article 66 of the Constitution, the Vice-President of India is elected by`,
      verify: { kind: "value", inputs: {  }, params: { q: "elect" } },
      options: [
        { key: "A", text: t`all the members of both Houses of Parliament, elected and nominated`, correct: true, value: "all_mps" },
        { key: "B", text: t`the elected members of Parliament and of the state Legislative Assemblies`, correct: false, misconceptionId: "C02-M1", value: "mps_and_mlas" },
        { key: "C", text: t`the elected members of both Houses of Parliament, and no one else`, correct: false, misconceptionId: "C02-M2", value: "elected_mps_only" },
        { key: "D", text: t`the members of the Rajya Sabha, the House the Vice-President chairs`, correct: false, misconceptionId: "C02-M3", value: "rs_members_only" },
      ],
      solution: {
        steps: [
          t`Article 66: the electoral college is all the members of both Houses of Parliament.`,
          t`Nominated members vote too; state MLAs take no part.`,
          t`Elected MPs and MLAs together elect the President, not the Vice-President.`,
        ],
      },
    },
    {
      id: "C02-Q2",
      source: { kind: "pyqvault-practice", ref: "nda/government-structure-parliament-judiciary-and-constitutional-bodies/practice b51b19b0" },
      stem: t`Under Article 67, Parliament may remove the Vice-President from office by a resolution. Which one of the following is correct about that resolution?`,
      verify: { kind: "value", inputs: {  }, params: { q: "remove" } },
      options: [
        { key: "A", text: t`Once the Rajya Sabha passes it, no vote of the Lok Sabha is needed.`, correct: false, misconceptionId: "C02-M3", value: "rs_alone" },
        { key: "B", text: t`It must charge the Vice-President with violating the Constitution.`, correct: false, misconceptionId: "C02-M4", value: "impeachment" },
        { key: "C", text: t`The Lok Sabha, the House the people elect, must pass it first.`, correct: false, misconceptionId: "C02-M5", value: "ls_starts" },
        { key: "D", text: t`It can be moved only in the Rajya Sabha.`, correct: true, value: "rs_resolution_ls_agrees" },
      ],
      solution: {
        steps: [
          t`Article 67(b): the resolution can be moved only in the Rajya Sabha, after 14 days' notice.`,
          t`It needs a majority of all the Rajya Sabha's members, and the Lok Sabha must then agree to it.`,
          t`No ground is named: impeachment for violating the Constitution is the President's process.`,
        ],
      },
    },
    {
      id: "C02-Q3",
      source: { kind: "pyqvault-practice", ref: "nda/government-structure-parliament-judiciary-and-constitutional-bodies/practice bef12c5c" },
      stem: t`Which one of the following statements about the Vice-President's term of office is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "term" } },
      options: [
        { key: "A", text: t`A Vice-President may serve one term only, and cannot be re-elected.`, correct: false, misconceptionId: "C02-M9", value: "one_term_only" },
        { key: "B", text: t`There is no limit on terms: a Vice-President may stand for the office again.`, correct: true, value: "no_term_limit" },
        { key: "C", text: t`A Vice-President holds office for six years, like a member of the Rajya Sabha.`, correct: false, misconceptionId: "C02-M3", value: "six_year_term" },
        { key: "D", text: t`A Vice-President elected after a mid-term vacancy serves only the rest of that term.`, correct: false, misconceptionId: "C02-M8", value: "rest_of_term_vp" },
      ],
      solution: {
        steps: [
          t`Article 67: the term is five years, not a Rajya Sabha member's six.`,
          t`The Constitution sets no limit on terms, so re-election is allowed.`,
          t`A Vice-President elected after a vacancy serves a full five years.`,
        ],
      },
    },
    {
      id: "C02-Q4",
      source: { kind: "pyqvault-practice", ref: "nda/government-structure-parliament-judiciary-and-constitutional-bodies/practice 36f6ff0f" },
      stem: t`A Vice-President resigns halfway through the term. Which one of the following is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "vp_vacancy" } },
      options: [
        { key: "A", text: t`The new Vice-President serves only the rest of the old Vice-President's term.`, correct: false, misconceptionId: "C02-M8", value: "rest_of_old_term" },
        { key: "B", text: t`A new Vice-President is elected as soon as possible; no time limit is fixed.`, correct: true, value: "as_soon_as_possible" },
        { key: "C", text: t`A new Vice-President must be elected within six months of the vacancy.`, correct: false, misconceptionId: "C02-M6", value: "within_six_months" },
        { key: "D", text: t`The Deputy Chairman of the Rajya Sabha becomes Vice-President until the term ends.`, correct: false, misconceptionId: "C02-M7", value: "deputy_chairman_vp" },
      ],
      solution: {
        steps: [
          t`Article 68: the election to fill the vacancy is held as soon as possible; no time limit is fixed.`,
          t`The six-month limit is for a vacancy in the President's office.`,
          t`No one acts as Vice-President meanwhile, and the person elected serves a full five years.`,
        ],
      },
    },
    {
      id: "C02-Q5",
      source: { kind: "authored" },
      stem: t`The President of India dies in office. Which one of the following is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "pres_vacancy" } },
      options: [
        { key: "A", text: t`While standing in for the President, the Vice-President still chairs the Rajya Sabha.`, correct: false, misconceptionId: "C02-M10", value: "chairs_rs_too" },
        { key: "B", text: t`The Vice-President acts as President until a newly elected President takes office.`, correct: true, value: "acts_until_new" },
        { key: "C", text: t`The Constitution fixes no time limit for electing the new President.`, correct: false, misconceptionId: "C02-M6", value: "no_limit_president" },
        { key: "D", text: t`The Vice-President becomes President for the rest of the old five-year term.`, correct: false, misconceptionId: "C02-M8", value: "finishes_term" },
      ],
      solution: {
        steps: [
          t`Article 65: the Vice-President acts as President until a newly elected President takes office.`,
          t`Article 62: that election must be held within six months, and the winner serves a full five years.`,
          t`Meanwhile the Deputy Chairman, not the Vice-President, presides over the Rajya Sabha.`,
        ],
      },
    },
    {
      id: "C02-Q6",
      source: { kind: "authored" },
      stem: t`Which one of the following statements about the Vice-President of India is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "mixed" } },
      options: [
        { key: "A", text: t`Disputes about the Vice-President's election are decided by the Supreme Court.`, correct: true, value: "sc_disputes" },
        { key: "B", text: t`A candidate for Vice-President must be qualified for election to the Lok Sabha.`, correct: false, misconceptionId: "C02-M1", value: "lok_sabha_qualified" },
        { key: "C", text: t`Nominated members of Parliament have no vote in the Vice-President's election.`, correct: false, misconceptionId: "C02-M2", value: "nominated_no_vote" },
        { key: "D", text: t`A Rajya Sabha member elected Vice-President keeps the seat in the House.`, correct: false, misconceptionId: "C02-M3", value: "keeps_seat" },
      ],
      solution: {
        steps: [
          t`Article 71: disputes about the Vice-President's election are decided by the Supreme Court.`,
          t`A candidate must be qualified for the Rajya Sabha, and nominated MPs do vote.`,
          t`A member of either House who is elected Vice-President gives up the seat.`,
        ],
      },
    },
  ],
};
