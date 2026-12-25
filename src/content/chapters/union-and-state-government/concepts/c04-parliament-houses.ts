import type { Concept } from "../../../types.ts";
import * as F from "../figures.ts";

const t = String.raw;

export const c04: Concept = {
  id: "C04",
  status: "approved",
  hook: {
    prompt: t`The President is not a member of the Lok Sabha or the Rajya Sabha. Yet the Constitution counts the President as part of Parliament. Why?`,
    reveal: t`Article 79 makes Parliament the President and the two Houses. The President calls the Houses to meet, can dissolve the Lok Sabha, and no bill becomes law without the President's assent.`,
  },
  explanation: {
    intuition: [
      t`**Parliament** is the body that makes laws for the whole of India.`,
      t`It has two Houses: the **Lok Sabha** (House of the People) and the **Rajya Sabha** (Council of States).`,
      t`The people elect Lok Sabha members directly, so the Lok Sabha speaks for the people.`,
      t`The Rajya Sabha speaks for the states: their **MLAs** (members of each state's Legislative Assembly) elect most of its members.`,
      t`The President is a part of Parliament too, though the President is a member of neither House.`,
      t`India took this design mainly from the British Parliament, which meets at Westminster in London.`,
    ],
    figure: F.parliament,
    formal: [
      {
        title: "Parliament under Article 79",
        figure: F.presidentAndHouses,
        points: [
          t`Article 79: Parliament is the President and two Houses, the Council of States and the House of the People.`,
          t`The President **summons** each House (calls it to meet) and **prorogues** it (ends its session).`,
          t`The President can also **dissolve** the Lok Sabha: end it early, so that a new one is elected.`,
          t`Article 79 does not name the Vice-President or the Prime Minister as parts of Parliament.`,
          t`As in Britain's Westminster model, the government is formed from Parliament and answers to the Lok Sabha.`,
        ],
      },
      {
        title: "The Lok Sabha",
        figure: F.lokSabhaSeats,
        points: [
          t`Its members are **directly elected**: adult citizens vote for them in constituencies.`,
          t`Article 81 allows up to 530 members from the states and up to 20 from the Union Territories.`,
          t`Seats are shared among the states by population, as counted in the 1971 census, frozen until after the first census taken after 2026.`,
          t`Members from Union Territories are also chosen by direct election, under a law of Parliament.`,
          t`Its term is five years from its first meeting, unless it is dissolved sooner.`,
          t`The President could once nominate up to two Anglo-Indian members; that provision ended in 2020.`,
        ],
      },
      {
        title: "The Rajya Sabha",
        figure: F.rajyaSabhaSeats,
        points: [
          t`Article 80 allows up to 250 members: up to 238 elected, and 12 nominated by the President.`,
          t`The 12 nominated members have special knowledge of literature, science, art or social service.`,
          t`Each state's members are elected by the **elected** members of its Legislative Assembly.`,
          t`They vote by **single transferable vote**: a kind of proportional representation in which voters rank the candidates.`,
          t`Seats are shared roughly by population, so states do not get equal seats as in the US Senate.`,
          t`By Parliament's law, Union Territories with their own assembly, such as Delhi and Puducherry, send members.`,
        ],
      },
      {
        title: "A permanent House",
        figure: F.rajyaSabhaRotation,
        points: [
          t`A **permanent** House is one that is never dissolved: the Rajya Sabha is such a House.`,
          t`About one-third of its members retire every second year, and new members are elected in their place.`,
          t`So a member's full term is six years (set by law), while the House itself goes on.`,
          t`The Lok Sabha, by contrast, ends after five years or on dissolution, and is elected afresh as a whole.`,
        ],
      },
      {
        title: "Presiding officers",
        figure: F.presidingOfficers,
        points: [
          t`A **presiding officer** runs the sittings of a House.`,
          t`The Lok Sabha elects a **Speaker** and a Deputy Speaker from its own members.`,
          t`The **Vice-President** is the Chairman of the Rajya Sabha, though not a member of it.`,
          t`The Rajya Sabha elects its Deputy Chairman from its own members.`,
          t`The Speaker keeps order in the House and decides whether a bill is a **money bill** (a bill only on taxes, borrowing or spending).`,
          t`The Speaker also presides over a **joint sitting**, when the two Houses meet together.`,
        ],
      },
      {
        title: "Quorum, votes and sessions",
        points: [
          t`**Quorum** is the least number of members needed for a sitting: one-tenth of the House's total members.`,
          t`Without a quorum, the presiding officer adjourns the House or suspends the sitting.`,
          t`In ordinary voting, the Speaker or Chairman does not vote at first.`,
          t`When the votes are tied, the Speaker or Chairman gives a **casting vote** to decide.`,
          t`A **session** is a period of sittings; no more than six months may pass between two sessions.`,
          t`So Parliament meets at least twice a year; the Budget, Monsoon and Winter sessions are only a custom.`,
        ],
      },
      {
        title: "Who can be a member",
        figure: F.disqualification,
        points: [
          t`A member must be a citizen of India, at least 25 for the Lok Sabha and 30 for the Rajya Sabha.`,
          t`No one can be a member of both Houses at once.`,
          t`Under Article 102, a member who holds an **office of profit** (a paid post under a government) is disqualified, unless a law exempts that post.`,
          t`So is a member who voluntarily takes the citizenship of another country.`,
          t`In such cases the President decides, after getting the Election Commission's opinion and acting on it.`,
          t`A member who **defects**, for example by giving up their party, is disqualified by the Speaker or the Chairman.`,
        ],
      },
    ],
    worked: {
      prompt: t`MP A of the Lok Sabha voluntarily takes the citizenship of another country. MP B of the Lok Sabha gives up membership of the party on whose ticket they were elected. Who decides whether each is disqualified?`,
      steps: [
        t`Taking foreign citizenship is a disqualification under Article 102(1).`,
        t`For such a case the President decides, after getting the Election Commission's opinion and acting on it.`,
        t`Giving up one's party is defection, a disqualification under the Tenth Schedule.`,
        t`Defection cases are decided by the presiding officer: in the Lok Sabha, the Speaker.`,
      ],
      answer: t`MP A: the President, on the Election Commission's opinion. MP B: the Speaker.`,
    },
    visualSpec: t`A diagram of Parliament: the President above two Houses; tapping each House shows who elects its members, its term and its presiding officer.`,
  },
  misconceptions: [
    {
      id: "C04-M1",
      mistake: "Thinks the President nominates the Deputy Chairman of the Rajya Sabha, mixing it with the 12 nominated members.",
      remediation: "The Rajya Sabha elects its Deputy Chairman from its own members. The President nominates only the 12 members for literature, science, art and social service.",
      fallback: { kind: "none" },
    },
    {
      id: "C04-M2",
      mistake: "Thinks the Lok Sabha must always run its full five years.",
      remediation: "Five years is the Lok Sabha's longest normal term. The President can dissolve it sooner.",
      fallback: { kind: "none" },
    },
    {
      id: "C04-M3",
      mistake: "Thinks Lok Sabha members vote to elect the Rajya Sabha.",
      remediation: "A state's Rajya Sabha members are elected by the elected MLAs of that state's Legislative Assembly, not by Lok Sabha members.",
      fallback: { kind: "none" },
    },
    {
      id: "C04-M4",
      mistake: "Thinks the Speaker votes in the first instance, like every other member.",
      remediation: "In ordinary voting the Speaker does not vote at first. The Speaker votes only to break a tie: a casting vote.",
      fallback: { kind: "none" },
    },
    {
      id: "C04-M5",
      mistake: "Thinks the Speaker never votes at all, to stay neutral.",
      remediation: "The Speaker stays out of ordinary voting, but gives a casting vote when the votes are tied.",
      fallback: { kind: "none" },
    },
    {
      id: "C04-M6",
      mistake: "Thinks the Speaker votes as a member and then gets a second, casting vote in a tie.",
      remediation: "The Speaker has no first vote in ordinary voting. The casting vote is the Speaker's only vote, used when the votes are tied.",
      fallback: { kind: "none" },
    },
    {
      id: "C04-M7",
      mistake: "Thinks the Speaker presides over the Rajya Sabha as well as the Lok Sabha.",
      remediation: "The Vice-President, as Chairman, presides over the Rajya Sabha. The Speaker presides over the Lok Sabha, and over a joint sitting of both Houses.",
      fallback: { kind: "none" },
    },
    {
      id: "C04-M8",
      mistake: "Thinks the Speaker, not the President, summons and prorogues the Houses.",
      remediation: "The President summons and prorogues each House. The Speaker runs the Lok Sabha's sittings and can adjourn them.",
      fallback: { kind: "none" },
    },
    {
      id: "C04-M9",
      mistake: "Thinks the Speaker is the head of the whole Parliament: calls it to meet and chairs both Houses.",
      remediation: "The President summons and prorogues the Houses. The Speaker presides over the Lok Sabha only; the Vice-President chairs the Rajya Sabha.",
      fallback: { kind: "none" },
    },
    {
      id: "C04-M10",
      mistake: "Thinks Parliament is only its two Houses, leaving out the President.",
      remediation: "Article 79 makes the President a part of Parliament, along with the Lok Sabha and the Rajya Sabha.",
      fallback: { kind: "none" },
    },
    {
      id: "C04-M11",
      mistake: "Thinks the Vice-President is a separate part of Parliament because the Vice-President chairs the Rajya Sabha.",
      remediation: "The Vice-President chairs the Rajya Sabha but is not a member of it. Article 79 names only the President and the two Houses.",
      fallback: { kind: "none" },
    },
    {
      id: "C04-M12",
      mistake: "Thinks the Prime Minister, not the President, is a part of Parliament.",
      remediation: "Article 79 names the President and the two Houses. The Prime Minister heads the government but is not named as a part of Parliament.",
      fallback: { kind: "none" },
    },
    {
      id: "C04-M13",
      mistake: "Thinks the Rajya Sabha can be dissolved, like the Lok Sabha.",
      remediation: "The Rajya Sabha is a permanent House: it is never dissolved. Only the Lok Sabha can be dissolved.",
      fallback: { kind: "none" },
    },
    {
      id: "C04-M14",
      mistake: "Thinks all Rajya Sabha members are elected together every six years, like a Lok Sabha election.",
      remediation: "Each member serves six years, but about a third of the members retire every second year, so the House goes on.",
      fallback: { kind: "none" },
    },
    {
      id: "C04-M15",
      mistake: "Thinks every state has equal seats in the Rajya Sabha, as in the US Senate.",
      remediation: "Rajya Sabha seats are shared roughly by population, so a large state sends more members than a small one.",
      fallback: { kind: "none" },
    },
    {
      id: "C04-M16",
      mistake: "Takes the quorum to be half the House, mixing it with a majority.",
      remediation: "The quorum, the least number needed for a sitting, is one-tenth of the House's total members.",
      fallback: { kind: "none" },
    },
    {
      id: "C04-M17",
      mistake: "Thinks the Constitution fixes three sessions a year.",
      remediation: "The Budget, Monsoon and Winter sessions are a custom. The Constitution only says six months must not pass between two sessions.",
      fallback: { kind: "none" },
    },
    {
      id: "C04-M18",
      mistake: "Thinks Parliament need meet only once a year, for the Budget.",
      remediation: "No more than six months may pass between two sessions, so Parliament must meet at least twice a year.",
      fallback: { kind: "none" },
    },
  ],
  items: [
    {
      id: "C04-Q1",
      source: { kind: "pyqvault-practice", ref: "nda/government-structure-parliament-judiciary-and-constitutional-bodies/2025 Apr fce1bd97" },
      stem: t`Which one of the following statements about the Parliament of India is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "rs_elect" } },
      options: [
        { key: "A", text: t`The Lok Sabha cannot be dissolved before its five-year term ends.`, correct: false, misconceptionId: "C04-M2", value: "ls_fixed_term" },
        { key: "B", text: t`Lok Sabha members vote in the election of Rajya Sabha members.`, correct: false, misconceptionId: "C04-M3", value: "ls_votes_rs" },
        { key: "C", text: t`Most Rajya Sabha members are elected by single transferable vote.`, correct: true, value: "rs_stv" },
        { key: "D", text: t`The President nominates the Deputy Chairman of the Rajya Sabha.`, correct: false, misconceptionId: "C04-M1", value: "dc_nominated" },
      ],
      solution: {
        steps: [
          t`Most Rajya Sabha members are elected by state MLAs by single transferable vote; only 12 are nominated.`,
          t`The Deputy Chairman is elected by the Rajya Sabha, and the Lok Sabha can be dissolved before five years.`,
          t`Lok Sabha members take no part in electing the Rajya Sabha.`,
        ],
      },
    },
    {
      id: "C04-Q2",
      source: { kind: "pyqvault-practice", ref: "nda/government-structure-parliament-judiciary-and-constitutional-bodies/2021 Apr f3f74382" },
      stem: t`In ordinary voting in the Lok Sabha, the Speaker`,
      verify: { kind: "value", inputs: {  }, params: { q: "speaker_vote" } },
      options: [
        { key: "A", text: t`votes first, like every other member`, correct: false, misconceptionId: "C04-M4", value: "first_instance" },
        { key: "B", text: t`never votes, so as to stay neutral`, correct: false, misconceptionId: "C04-M5", value: "never_votes" },
        { key: "C", text: t`votes as a member, then again to break a tie`, correct: false, misconceptionId: "C04-M6", value: "two_votes" },
        { key: "D", text: t`votes only when the votes are tied`, correct: true, value: "casting_vote" },
      ],
      solution: {
        steps: [
          t`In ordinary voting the Speaker does not vote at first.`,
          t`When the votes are tied, the Speaker gives a casting vote, which decides the question.`,
        ],
      },
    },
    {
      id: "C04-Q3",
      source: { kind: "pyqvault-practice", ref: "nda/government-structure-parliament-judiciary-and-constitutional-bodies/2026 Apr 71076603" },
      stem: t`Consider the following statements: (1) The President summons each House of Parliament and prorogues it. (2) The Speaker of the Lok Sabha also presides over sittings of the Rajya Sabha. Which of the statements given above is/are correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "summon" } },
      options: [
        { key: "A", text: t`Neither 1 nor 2`, correct: false, misconceptionId: "C04-M8", value: "neither_true" },
        { key: "B", text: t`2 only`, correct: false, misconceptionId: "C04-M9", value: "two_only" },
        { key: "C", text: t`1 only`, correct: true, value: "one_only" },
        { key: "D", text: t`Both 1 and 2`, correct: false, misconceptionId: "C04-M7", value: "both_true" },
      ],
      solution: {
        steps: [
          t`Statement 1 is correct: the President summons and prorogues each House.`,
          t`Statement 2 is wrong: the Vice-President, as Chairman, presides over the Rajya Sabha.`,
          t`The Speaker presides over the Lok Sabha, and over a joint sitting of the two Houses.`,
        ],
      },
    },
    {
      id: "C04-Q4",
      source: { kind: "pyqvault-practice", ref: "nda/government-structure-parliament-judiciary-and-constitutional-bodies/practice 2aba2980" },
      stem: t`Under Article 79 of the Constitution, the Parliament of India consists of`,
      verify: { kind: "value", inputs: {  }, params: { q: "art79" } },
      options: [
        { key: "A", text: t`the Lok Sabha and the Rajya Sabha only`, correct: false, misconceptionId: "C04-M10", value: "ls_rs_only" },
        { key: "B", text: t`the President, the Vice-President and the two Houses`, correct: false, misconceptionId: "C04-M11", value: "pres_vp_houses" },
        { key: "C", text: t`the Prime Minister, the Lok Sabha and the Rajya Sabha`, correct: false, misconceptionId: "C04-M12", value: "pm_ls_rs" },
        { key: "D", text: t`the President, the Lok Sabha and the Rajya Sabha`, correct: true, value: "pres_ls_rs" },
      ],
      solution: {
        steps: [
          t`Article 79: Parliament consists of the President and two Houses.`,
          t`The two Houses are the Council of States (Rajya Sabha) and the House of the People (Lok Sabha).`,
        ],
      },
    },
    {
      id: "C04-Q5",
      source: { kind: "pyqvault-practice", ref: "nda/government-structure-parliament-judiciary-and-constitutional-bodies/practice 6ca87751" },
      stem: t`Which one of the following statements about the Rajya Sabha is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "rs_perm" } },
      options: [
        { key: "A", text: t`Every state sends the same number of members to it.`, correct: false, misconceptionId: "C04-M15", value: "equal_states" },
        { key: "B", text: t`About a third of its members retire every second year.`, correct: true, value: "permanent_third" },
        { key: "C", text: t`The President can dissolve it early, as with the Lok Sabha.`, correct: false, misconceptionId: "C04-M13", value: "dissolvable" },
        { key: "D", text: t`All its elected members are chosen together, every six years.`, correct: false, misconceptionId: "C04-M14", value: "all_together" },
      ],
      solution: {
        steps: [
          t`About a third of its members retire every second year, so they are never all elected together.`,
          t`The Rajya Sabha is a permanent House; only the Lok Sabha can be dissolved.`,
          t`Its seats are shared among the states roughly by population, not equally.`,
        ],
      },
    },
    {
      id: "C04-Q6",
      source: { kind: "pyqvault-practice", ref: "nda/government-structure-parliament-judiciary-and-constitutional-bodies/practice 8370df75" },
      stem: t`Which one of the following statements about the working of Parliament is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "quorum" } },
      options: [
        { key: "A", text: t`A sitting of either House needs a tenth of its total members present.`, correct: true, value: "tenth_quorum" },
        { key: "B", text: t`A sitting of either House needs half of its total members present.`, correct: false, misconceptionId: "C04-M16", value: "half_quorum" },
        { key: "C", text: t`The Constitution fixes three sessions a year: Budget, Monsoon and Winter.`, correct: false, misconceptionId: "C04-M17", value: "three_sessions" },
        { key: "D", text: t`Parliament need meet only once a year, to pass the Budget.`, correct: false, misconceptionId: "C04-M18", value: "once_a_year" },
      ],
      solution: {
        steps: [
          t`The quorum for a sitting of either House is one-tenth of its total members.`,
          t`The Constitution only says six months must not pass between two sessions.`,
          t`So Parliament meets at least twice a year; the three named sessions are a custom.`,
        ],
      },
    },
  ],
};
