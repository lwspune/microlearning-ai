import type { Concept } from "../../../types.ts";
import * as F from "../figures.ts";

const t = String.raw;

export const c05: Concept = {
  id: "C05",
  status: "approved",
  hook: {
    prompt: t`Party P gets 40% of the votes in each of 10 constituencies; parties Q and R get 30% each everywhere. Each constituency elects one member. How many seats does P win?`,
    reveal: t`All 10. In each constituency P has the most votes, and under first past the post that is enough to win. If seats followed vote shares, P would get 4.`,
  },
  explanation: {
    intuition: [
      t`An **election** is how citizens choose the people who will represent them.`,
      t`A **constituency** is an area whose voters together elect a representative.`,
      t`Under **first past the post** (FPTP), the candidate with the most votes in a constituency wins.`,
      t`Under **proportional representation** (PR), each party's share of seats follows its share of votes.`,
      t`India uses FPTP for the Lok Sabha, the state Legislative Assemblies and the panchayats.`,
      t`It uses a form of PR, the **single transferable vote**, for the President, the Vice-President, the Rajya Sabha and Legislative Councils.`,
    ],
    figure: F.electionsIdea,
    formal: [
      {
        title: "First past the post",
        figure: F.fptpSeats,
        points: [
          t`Each Lok Sabha or Assembly constituency elects one member: it is a **single-member constituency**.`,
          t`Each voter votes for one candidate, and the candidate with the most votes wins.`,
          t`The winner needs only more votes than every rival, not more than half the votes cast.`,
          t`So a party can win a far bigger share of seats than its share of votes.`,
          t`India chose FPTP because it is simple for voters and tends to give one party a clear majority.`,
          t`A clear majority makes for a stable government.`,
        ],
      },
      {
        title: "Proportional representation",
        figure: F.prSeats,
        points: [
          t`PR shares the seats among parties in proportion to their votes: about 30% of the votes, about 30% of the seats.`,
          t`Under PR a constituency is large and elects several members; Israel treats the whole country as one.`,
          t`In the **list system**, used in Israel and the Netherlands, voters choose a party, not a candidate.`,
          t`Each party then fills its seats from its own list of candidates.`,
          t`India does not use the list system; it uses another form of PR, the single transferable vote.`,
        ],
      },
      {
        title: "The single transferable vote",
        figure: F.stvBallot,
        points: [
          t`Under the **single transferable vote** (STV), each voter ranks the candidates: 1 for the first choice, 2 for the next, and so on.`,
          t`A candidate wins on reaching a **quota**: the number of votes divided by (seats + 1), plus 1.`,
          t`If seats are still empty, votes move to the voters' next choices: from winners' surplus votes, or from the last candidate, who drops out.`,
          t`India uses STV for the President, the Vice-President, the Rajya Sabha and the state Legislative Councils.`,
          t`For the President, the Vice-President and the Rajya Sabha, MPs or MLAs cast the votes, not the people.`,
          t`The elected members of panchayats and municipalities are chosen directly, by first past the post, not by STV.`,
        ],
      },
      {
        title: "Universal adult franchise",
        figure: F.adultFranchise,
        points: [
          t`**Franchise** (or **suffrage**) is the right to vote.`,
          t`**Universal adult franchise** means every adult citizen may vote, whatever their caste, religion, sex, education or wealth.`,
          t`Article 326 bases elections to the Lok Sabha and the Assemblies on adult suffrage.`,
          t`The Constitution of 1950 set the voting age at 21.`,
          t`The 61st Amendment (1988) lowered it to 18, in Article 326 itself.`,
          t`A citizen may be barred from voting on grounds such as unsound mind, crime or corrupt practice.`,
        ],
      },
      {
        title: "Reserved constituencies",
        figure: F.reservedSeats,
        points: [
          t`Articles 330 and 332 reserve seats for **Scheduled Castes** (SCs) and **Scheduled Tribes** (STs) in the Lok Sabha and the Assemblies.`,
          t`In a **reserved constituency**, only a candidate from that group may stand, but every voter of the constituency votes.`,
          t`The Constituent Assembly rejected **separate electorates**, in which a community's voters alone elect its members.`,
          t`The Delimitation Commission decides which constituencies are reserved.`,
          t`For STs it picks those with the highest share of ST people.`,
          t`For SCs it picks those with a high share of SC people, spread across the state.`,
        ],
      },
      {
        title: "Delimitation",
        figure: F.delimitation,
        points: [
          t`**Delimitation** means drawing the boundaries of constituencies, so that those in a state hold roughly equal numbers of people.`,
          t`The **Delimitation Commission** does this. The President appoints it, under a law made by Parliament.`,
          t`It is headed by a serving or retired Supreme Court judge, and works with the Election Commission.`,
          t`It is not permanent: a new one is set up when needed, the latest under a law of 2002.`,
          t`That law gives its orders the force of law and says no court may question them.`,
          t`The orders are laid before the Lok Sabha and the Assembly concerned, but these Houses cannot modify them.`,
        ],
      },
      {
        title: "The Election Commission",
        figure: F.electionCommission,
        points: [
          t`Article 324 gives the Election Commission the **superintendence, direction and control** of elections: it oversees and runs them.`,
          t`This covers elections to Parliament and the state legislatures, and to the offices of President and Vice-President.`,
          t`Panchayat and municipal elections are run by each state's own **State Election Commission**.`,
          t`The President appoints the Chief Election Commissioner (CEC) and the other Election Commissioners; since 1993 it has had several members.`,
          t`The CEC can be removed only like a Supreme Court judge; another commissioner only on the CEC's recommendation.`,
          t`A dispute over an MP's or MLA's election goes to the High Court as an **election petition**, not to the Commission.`,
        ],
      },
      {
        title: "Recognising political parties",
        figure: F.partyRecognition,
        points: [
          t`The Election Commission **recognises** parties as national or state parties, going by their votes and seats in elections.`,
          t`One way to qualify as a national party is to be recognised as a state party in four or more states.`,
          t`A recognised party gets a symbol reserved for its candidates.`,
        ],
      },
    ],
    worked: {
      figure: F.quotaWorked,
      prompt: t`A state's Legislative Assembly has 200 elected MLAs. All of them vote, by single transferable vote, to fill 4 Rajya Sabha seats. What quota of votes does a candidate need to win a seat?`,
      steps: [
        t`Under STV the quota is the number of votes divided by (seats + 1), plus 1.`,
        t`Votes divided by (seats + 1): $200 \div (4 + 1) = 40$.`,
        t`Add 1: the quota is 41.`,
        t`Check: five candidates would need $5 \times 41 = 205$ votes, more than 200, so at most 4 can reach the quota.`,
      ],
      answer: t`41 votes, counting first preferences and votes transferred from other candidates`,
    },
    visualSpec: t`A map of ten constituencies with a vote bar in each; switching between first past the post and proportional representation re-colours the seats for the same votes.`,
  },
  misconceptions: [
    {
      id: "C05-M1",
      mistake: "Thinks a first-past-the-post winner needs more than half the votes cast.",
      remediation: "Under first past the post the candidate with the most votes wins, even with less than half of them. No majority is needed.",
      fallback: { kind: "none" },
    },
    {
      id: "C05-M2",
      mistake: "Copies the single transferable vote onto direct elections: thinks Lok Sabha, Assembly and panchayat voters rank candidates and a winner must reach a quota.",
      remediation: "Lok Sabha, Assembly and panchayat elections use first past the post: one vote each, and the most votes wins. Ranked votes and a quota are for STV elections such as the President's, the Rajya Sabha's and the Legislative Councils'.",
      fallback: { kind: "none" },
    },
    {
      id: "C05-M3",
      mistake: "Thinks Lok Sabha seats are shared among parties by their vote share, with voters choosing a party list, as in Israel.",
      remediation: "That is the list system of proportional representation, used in Israel and the Netherlands. Each Lok Sabha constituency elects one member: the candidate with the most votes.",
      fallback: { kind: "none" },
    },
    {
      id: "C05-M4",
      mistake: "Thinks the voting age has been 18 ever since the Constitution came into force in 1950.",
      remediation: "The Constitution of 1950 set the voting age at 21. The 61st Amendment (1988) lowered it to 18, in Article 326.",
      fallback: { kind: "none" },
    },
    {
      id: "C05-M5",
      mistake: "Thinks the Lok Sabha can amend the Delimitation Commission's orders, reserved seats included, as it amends a bill.",
      remediation: "The Commission's orders are laid before the Lok Sabha and the Assembly concerned, but these Houses cannot modify them. The orders have the force of law.",
      fallback: { kind: "none" },
    },
    {
      id: "C05-M6",
      mistake: "Thinks the Delimitation Commission is a permanent body, like the Election Commission.",
      remediation: "The Election Commission is permanent, under Article 324. A Delimitation Commission is set up under a law of Parliament when constituencies are to be redrawn, the latest in 2002.",
      fallback: { kind: "none" },
    },
    {
      id: "C05-M7",
      mistake: "Thinks the Union's election bodies, the Election Commission of India and the Delimitation Commission, also handle panchayat and municipal elections.",
      remediation: "Each state's State Election Commission runs its panchayat and municipal elections. The Election Commission of India and the Delimitation Commission deal with Parliament and the state legislatures.",
      fallback: { kind: "none" },
    },
    {
      id: "C05-M8",
      mistake: "Thinks the Election Commission decides disputes about who won an election, since it runs the elections.",
      remediation: "The Election Commission conducts elections. A dispute over an MP's or MLA's election goes to the High Court as an election petition.",
      fallback: { kind: "none" },
    },
    {
      id: "C05-M9",
      mistake: "Thinks the Chief Election Commissioner serves at the government's pleasure, like a minister.",
      remediation: "Under Article 324, the CEC can be removed only in the way a Supreme Court judge is removed. This keeps the Commission independent of the government.",
      fallback: { kind: "none" },
    },
    {
      id: "C05-M10",
      mistake: "Thinks only voters of the reserved group may vote in a reserved constituency, like a separate electorate.",
      remediation: "In a reserved constituency only a candidate from the group may stand, but every voter of the constituency votes. The Constitution rejected separate electorates.",
      fallback: { kind: "none" },
    },
  ],
  items: [
    {
      id: "C05-Q1",
      source: { kind: "pyqvault-practice", ref: "nda/fundamental-rights-dpsp-and-local-governance/practice 483f8558" },
      stem: t`Under the first past the post system used for Lok Sabha elections, a candidate wins a constituency's seat by`,
      verify: { kind: "value", inputs: {  }, params: { q: "fptp_win" } },
      options: [
        { key: "A", text: t`being high on a party list, with seats shared by vote share`, correct: false, misconceptionId: "C05-M3", value: "party_list" },
        { key: "B", text: t`getting more votes than any other candidate there`, correct: true, value: "most_votes" },
        { key: "C", text: t`getting more than half of all the votes cast there`, correct: false, misconceptionId: "C05-M1", value: "over_half" },
        { key: "D", text: t`reaching a quota of first-preference and transferred votes`, correct: false, misconceptionId: "C05-M2", value: "quota_transfers" },
      ],
      solution: {
        steps: [
          t`Under first past the post each constituency elects one member.`,
          t`The candidate with the most votes wins, even with less than half of them.`,
          t`Quotas and ranked votes belong to STV; party lists and vote shares belong to the list system of PR.`,
        ],
      },
    },
    {
      id: "C05-Q2",
      source: { kind: "pyqvault-practice", ref: "nda/indian-constitution-making-foundation-and-amendments/2017 Apr 05a3b2f0" },
      stem: t`Which one of the following statements about Lok Sabha elections is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "ls_stmt" } },
      options: [
        { key: "A", text: t`The voting age has been 18 since the Constitution came into force.`, correct: false, misconceptionId: "C05-M4", value: "eighteen_1950" },
        { key: "B", text: t`Each voter ranks the candidates in order of preference: 1, 2, 3.`, correct: false, misconceptionId: "C05-M2", value: "rank_candidates" },
        { key: "C", text: t`The Election Commission decides disputes over who won a seat.`, correct: false, misconceptionId: "C05-M8", value: "ec_disputes" },
        { key: "D", text: t`The 61st Amendment (1988) lowered the voting age from 21 to 18.`, correct: true, value: "amend_61" },
      ],
      solution: {
        steps: [
          t`The Constitution of 1950 set the voting age at 21; the 61st Amendment (1988) lowered it to 18.`,
          t`Lok Sabha voters vote for one candidate each; they do not rank candidates.`,
          t`Election disputes go to the High Court as election petitions, not to the Election Commission.`,
        ],
      },
    },
    {
      id: "C05-Q3",
      source: { kind: "pyqvault-practice", ref: "nda/fundamental-rights-dpsp-and-local-governance/practice 1d99b940" },
      stem: t`Which one of the following pairs of an election and its electoral system is correctly matched?`,
      verify: { kind: "value", inputs: {  }, params: { q: "stv_pair" } },
      options: [
        { key: "A", text: t`Elected Legislative Council members: single transferable vote`, correct: true, value: "council_stv" },
        { key: "B", text: t`Lok Sabha members: over half the votes needed to win`, correct: false, misconceptionId: "C05-M1", value: "ls_over_half" },
        { key: "C", text: t`Elected Zila Parishad members: single transferable vote`, correct: false, misconceptionId: "C05-M2", value: "zila_stv" },
        { key: "D", text: t`Lok Sabha members: party lists, seats shared by vote share`, correct: false, misconceptionId: "C05-M3", value: "ls_party_list" },
      ],
      solution: {
        steps: [
          t`Elected members of a state Legislative Council are chosen by single transferable vote.`,
          t`Elected Zila Parishad members are chosen directly, by first past the post, not by STV.`,
          t`Lok Sabha members are elected by first past the post too: the most votes wins, even under half, and there are no party lists.`,
        ],
      },
    },
    {
      id: "C05-Q4",
      source: { kind: "pyqvault-practice", ref: "nda/government-structure-parliament-judiciary-and-constitutional-bodies/2018 Apr 24bd4a62" },
      stem: t`Which one of the following statements about the Election Commission of India is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "ec_stmt" } },
      options: [
        { key: "A", text: t`It decides disputes about the election of a Lok Sabha member.`, correct: false, misconceptionId: "C05-M8", value: "ec_petitions" },
        { key: "B", text: t`The President may remove the Chief Election Commissioner on the Prime Minister's advice.`, correct: false, misconceptionId: "C05-M9", value: "cec_pm_advice" },
        { key: "C", text: t`It conducts the elections of the President and the Vice-President.`, correct: true, value: "pres_vp_polls" },
        { key: "D", text: t`It runs panchayat and municipal elections too.`, correct: false, misconceptionId: "C05-M7", value: "ec_panchayats" },
      ],
      solution: {
        steps: [
          t`Article 324 gives the Election Commission control of elections to Parliament, the state legislatures, and the offices of President and Vice-President.`,
          t`State Election Commissions run panchayat and municipal elections; the High Court hears election petitions.`,
          t`The Chief Election Commissioner can be removed only like a Supreme Court judge.`,
        ],
      },
    },
    {
      id: "C05-Q5",
      source: { kind: "pyqvault-practice", ref: "nda/fundamental-rights-dpsp-and-local-governance/practice 5d896de7" },
      stem: t`Which one of the following statements about the Delimitation Commission is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "delim" } },
      options: [
        { key: "A", text: t`The President appoints it, under a law made by Parliament.`, correct: true, value: "president_appoints" },
        { key: "B", text: t`The Lok Sabha can amend its orders when they are laid before it.`, correct: false, misconceptionId: "C05-M5", value: "house_amends" },
        { key: "C", text: t`It is a permanent body, like the Election Commission.`, correct: false, misconceptionId: "C05-M6", value: "permanent_body" },
        { key: "D", text: t`It also draws the wards for panchayat and municipal elections.`, correct: false, misconceptionId: "C05-M7", value: "panchayat_wards" },
      ],
      solution: {
        steps: [
          t`The President appoints the Delimitation Commission, under a law made by Parliament.`,
          t`It is set up when needed, and it draws Lok Sabha and Assembly constituencies, not panchayat wards.`,
          t`Its orders are laid before the Lok Sabha, which cannot modify them.`,
        ],
      },
    },
    {
      id: "C05-Q6",
      source: { kind: "authored" },
      stem: t`Which one of the following statements about a Lok Sabha seat reserved for Scheduled Castes is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "reserved" } },
      options: [
        { key: "A", text: t`The Delimitation Commission decides that it is reserved, choosing a seat with a high SC share.`, correct: true, value: "commission_picks" },
        { key: "B", text: t`Only Scheduled Caste citizens of the constituency may vote there.`, correct: false, misconceptionId: "C05-M10", value: "sc_voters_only" },
        { key: "C", text: t`The Lok Sabha can amend the list of reserved seats laid before it.`, correct: false, misconceptionId: "C05-M5", value: "house_changes_list" },
        { key: "D", text: t`The winning SC candidate must get more than half the votes cast.`, correct: false, misconceptionId: "C05-M1", value: "sc_over_half" },
      ],
      solution: {
        steps: [
          t`The Delimitation Commission picks the reserved seats; for SCs, it picks constituencies with a high share of SC people.`,
          t`Only an SC candidate may stand there, but every voter of the constituency votes.`,
          t`The Lok Sabha cannot modify the Commission's orders, and the winner needs only the most votes.`,
        ],
      },
    },
  ],
};
