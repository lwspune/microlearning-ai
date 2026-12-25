import type { Concept } from "../../../types.ts";
import * as F from "../figures.ts";

const t = String.raw;

export const c06: Concept = {
  id: "C06",
  status: "approved",
  hook: {
    prompt: t`Since 1967, the committee of Parliament that checks how the government spent public money has, by convention, been chaired by a member of the Opposition. Why would Parliament hand that job to the government's critics?`,
    reveal: t`The Public Accounts Committee looks back at the money already spent, through the Comptroller and Auditor-General's audit reports. A chairman from the ruling side would be checking their own party's ministers; one from the Opposition makes the check a real one. For the same reason, no minister may be a member of the committee.`,
  },
  explanation: {
    intuition: [
      t`The **executive** is the branch that runs the government; here it means the Council of Ministers, led by the Prime Minister.`,
      t`It stays in office only while the Lok Sabha trusts it, so Parliament watches it throughout its term, not only at elections.`,
      t`Members ask ministers questions, and ministers answer them in the House.`,
      t`A **motion** is a formal proposal put to the House: some criticise the Council, and a no-confidence motion can remove it.`,
      t`Committees of MPs check, among other things, how public money is spent.`,
      t`The Rajya Sabha can question and criticise ministers, but only the Lok Sabha can remove the Council.`,
    ],
    figure: F.controlTools,
    formal: [
      {
        title: "The basis: Article 75(3)",
        points: [
          t`Article 75(3): the Council of Ministers is collectively responsible to the Lok Sabha.`,
          t`So the Council must explain its policies and actions to the House.`,
          t`Parliament does this mainly in three ways: questions, motions and committees.`,
          t`On money, the Lok Sabha also votes the demands for grants, and members may move cut motions on them.`,
        ],
      },
      {
        title: "Question Hour and Zero Hour",
        figure: F.questionHour,
        points: [
          t`In the Lok Sabha, the first hour of a sitting is normally **Question Hour**: members question ministers.`,
          t`A **starred question** (marked with an asterisk) is answered orally, and members may ask **supplementary** (follow-up) questions.`,
          t`An **unstarred question** gets a written answer, so no supplementary questions follow.`,
          t`A **short notice question** is on an urgent public matter, asked at shorter notice than usual, and answered orally.`,
          t`In the Lok Sabha, **Zero Hour** follows Question Hour, at 12 noon: members raise matters without a listed question or motion.`,
          t`Zero Hour is an Indian practice, in use since 1962; it is not mentioned in the Rules of Procedure.`,
        ],
      },
      {
        title: "No-confidence and censure",
        figure: F.motionsCompare,
        points: [
          t`A **no-confidence motion** says the Lok Sabha has lost confidence in the Council of Ministers as a whole.`,
          t`It can be moved only in the Lok Sabha, and needs the support of at least 50 members to be admitted.`,
          t`It need not state any reason; if it is passed, the Council of Ministers must resign.`,
          t`A **censure motion** criticises a policy or action of one minister, a group of ministers or the whole Council.`,
          t`It must state its reasons, and passing it does not by itself force the Council to resign.`,
          t`A **confidence motion** is moved by the government itself, to show that the Lok Sabha still supports it.`,
        ],
      },
      {
        title: "Raising an urgent matter",
        figure: F.urgentMotions,
        points: [
          t`An **adjournment motion** sets aside the House's listed business to discuss a definite matter of urgent public importance.`,
          t`It needs the support of 50 members to be admitted; the Rajya Sabha cannot use this device.`,
          t`It carries an element of **censure** (blame): it suggests the government has failed on that matter.`,
          t`A **calling attention motion** asks a minister to make a statement on a matter of urgent public importance.`,
          t`There is no debate or vote on the statement, only brief clarifying questions, so it does not censure the government.`,
          t`It is an Indian practice, in use since 1954, and unlike Zero Hour it is in the Rules of Procedure.`,
        ],
      },
      {
        title: "The Public Accounts Committee",
        figure: F.pacFlow,
        points: [
          t`A **committee** is a small group of MPs that studies a subject in depth and reports to the House.`,
          t`The **CAG** (Comptroller and Auditor-General) audits the Union's accounts; under Article 151 the President has them laid before Parliament.`,
          t`The **Public Accounts Committee** (PAC) examines those audit reports: was money spent as Parliament granted it?`,
          t`It has 22 members, 15 from the Lok Sabha and 7 from the Rajya Sabha, chosen every year.`,
          t`No minister can be a member of it, and the Speaker appoints its chairman.`,
          t`Since 1967, by convention, the chairman is a member of the Opposition.`,
        ],
      },
      {
        title: "Other financial committees",
        figure: F.committees,
        points: [
          t`The **Estimates Committee** has 30 members, all from the Lok Sabha, elected every year by proportional representation.`,
          t`It examines the estimates and suggests economies, so it is called a 'continuous economy committee'.`,
          t`The **Committee on Public Undertakings** has 22 members (15 Lok Sabha, 7 Rajya Sabha), and examines the reports and accounts of public undertakings.`,
          t`No minister can be a member of either committee.`,
          t`Since 1993, **departmental standing committees**, with members of both Houses, each watch one or more ministries and their demands for grants.`,
          t`Committee reports advise the House: they do not bind the government.`,
        ],
      },
    ],
    worked: {
      prompt: t`Three Lok Sabha members each want something different. A wants a minister's spoken reply on a new railway line, with a chance to follow up. B wants to mention a local flood briefly, with no question or motion listed. C wants a minister's statement on a sudden factory fire, without a debate. Which device suits each?`,
      steps: [
        t`A needs an oral answer with follow-up questions: a starred question, asked in Question Hour.`,
        t`B has nothing listed and wants to speak briefly: Zero Hour, right after Question Hour in the Lok Sabha.`,
        t`C wants only a minister's statement, with no debate or vote: a calling attention motion.`,
        t`None of these can remove the Council: that takes a vote of the Lok Sabha, such as a no-confidence motion.`,
      ],
      answer: t`A: a starred question; B: Zero Hour; C: a calling attention motion.`,
    },
    visualSpec: t`A day in the Lok Sabha as a clock: tapping Question Hour, Zero Hour, a motion or a committee shows who may use it, which House has it, and what it can do to the Council.`,
  },
  misconceptions: [
    {
      id: "C06-M1",
      mistake: "Swaps starred and unstarred questions: thinks a starred question gets a written answer.",
      remediation: "A starred question is answered orally in Question Hour, and members may ask supplementary questions on it. An unstarred question gets a written answer.",
      fallback: { kind: "none" },
    },
    {
      id: "C06-M2",
      mistake: "Thinks Zero Hour is a formal device laid down in the Rules of Procedure, like a motion.",
      remediation: "Zero Hour is an informal Indian practice, in use since 1962 and not in the Rules. The adjournment and calling attention motions are in the Rules.",
      fallback: { kind: "none" },
    },
    {
      id: "C06-M3",
      mistake: "Thinks the Rajya Sabha shares equally with the Lok Sabha in holding the Council to account, so it sits on every financial committee in equal numbers.",
      remediation: "The Council answers to the Lok Sabha alone (Article 75(3)). The Estimates Committee is all Lok Sabha; the PAC and the Committee on Public Undertakings have 15 Lok Sabha and 7 Rajya Sabha members.",
      fallback: { kind: "concept", id: "C03" },
    },
    {
      id: "C06-M4",
      mistake: "Thinks the no-confidence motion, being the weightier one, must state its reasons.",
      remediation: "A no-confidence motion need not state any reason: it asks only whether the House still trusts the Council. It is the censure motion that must state its reasons.",
      fallback: { kind: "none" },
    },
    {
      id: "C06-M5",
      mistake: "Thinks a censure motion, like a no-confidence motion, can be moved only against the whole Council.",
      remediation: "A censure motion may be aimed at one minister, a group of ministers or the whole Council, for a stated policy or action.",
      fallback: { kind: "none" },
    },
    {
      id: "C06-M6",
      mistake: "Thinks the no-confidence motion is the way to raise any urgent matter, since it too needs 50 members' support.",
      remediation: "A no-confidence motion asks whether the Council should go. An urgent matter is raised by an adjournment motion, which also needs 50 members' support to be admitted.",
      fallback: { kind: "none" },
    },
    {
      id: "C06-M7",
      mistake: "Mixes up the adjournment motion and the calling attention motion.",
      remediation: "A calling attention motion only asks a minister for a statement, with no debate or vote. An adjournment motion sets aside the listed business for a debate that carries an element of censure.",
      fallback: { kind: "none" },
    },
    {
      id: "C06-M8",
      mistake: "Thinks every financial committee is Lok Sabha only, because money matters belong to the Lok Sabha.",
      remediation: "Only the Estimates Committee is all Lok Sabha. The PAC and the Committee on Public Undertakings each have 7 Rajya Sabha members among their 22.",
      fallback: { kind: "concept", id: "C05" },
    },
    {
      id: "C06-M9",
      mistake: "Swaps the Public Accounts Committee and the Estimates Committee.",
      remediation: "The PAC looks back: it examines the CAG's audit of money already spent. The Estimates Committee, all Lok Sabha, examines the estimates and suggests economies.",
      fallback: { kind: "none" },
    },
    {
      id: "C06-M10",
      mistake: "Thinks a minister sits on, or chairs, the financial committees.",
      remediation: "No minister can be a member of these committees: they exist to check the ministers. The Speaker appoints the chairman, and the PAC's chairman is by convention from the Opposition.",
      fallback: { kind: "none" },
    },
  ],
  items: [
    {
      id: "C06-Q1",
      source: { kind: "authored" },
      stem: t`Consider the following statements about Parliament's control over the executive: (1) A starred question is answered orally, and members may ask supplementary questions on it. (2) Zero Hour is laid down in the Rules of Procedure of the Lok Sabha. (3) Members of the Rajya Sabha also sit on the Public Accounts Committee. Which of the statements given above is/are correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "question_hour" } },
      options: [
        { key: "A", text: t`3 only`, correct: false, misconceptionId: "C06-M1", value: "three_only" },
        { key: "B", text: t`1, 2 and 3`, correct: false, misconceptionId: "C06-M2", value: "all_three" },
        { key: "C", text: t`1 only`, correct: false, misconceptionId: "C06-M8", value: "one_only" },
        { key: "D", text: t`1 and 3 only`, correct: true, value: "one_three" },
      ],
      solution: {
        steps: [
          t`Statement 1 is correct: a starred question is answered orally, with supplementary questions.`,
          t`Statement 2 is wrong: Zero Hour is an informal practice and is not in the Rules of Procedure.`,
          t`Statement 3 is correct: the PAC has 7 Rajya Sabha members among its 22.`,
        ],
      },
    },
    {
      id: "C06-Q2",
      source: { kind: "authored" },
      stem: t`Consider the following statements about motions in the Lok Sabha: (1) A no-confidence motion need not state the reasons for it. (2) A censure motion can be moved against a single minister. (3) A calling attention motion is put to the vote, and if passed it censures the government. Which of the statements given above is/are correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "motions" } },
      options: [
        { key: "A", text: t`1 and 2 only`, correct: true, value: "one_two" },
        { key: "B", text: t`2 only`, correct: false, misconceptionId: "C06-M4", value: "two_only" },
        { key: "C", text: t`1 only`, correct: false, misconceptionId: "C06-M5", value: "one_only" },
        { key: "D", text: t`1, 2 and 3`, correct: false, misconceptionId: "C06-M7", value: "all_three" },
      ],
      solution: {
        steps: [
          t`Statement 1 is correct: a no-confidence motion need not give reasons; a censure motion must.`,
          t`Statement 2 is correct: a censure motion may target one minister, a group or the whole Council.`,
          t`Statement 3 is wrong: there is no debate or vote on a calling attention statement, so it censures no one.`,
        ],
      },
    },
    {
      id: "C06-Q3",
      source: { kind: "pyqvault-practice", ref: "nda/government-structure-parliament-judiciary-and-constitutional-bodies/practice 04f30c7b" },
      stem: t`In the Lok Sabha, which device lets a member set aside the House's listed business to discuss a definite matter of urgent public importance, and needs the support of at least 50 members to be admitted?`,
      verify: { kind: "value", inputs: {  }, params: { q: "urgent" } },
      options: [
        { key: "A", text: t`An adjournment motion`, correct: true, value: "adjournment" },
        { key: "B", text: t`Zero Hour`, correct: false, misconceptionId: "C06-M2", value: "zero_hour" },
        { key: "C", text: t`A no-confidence motion`, correct: false, misconceptionId: "C06-M6", value: "no_confidence" },
        { key: "D", text: t`A calling attention motion`, correct: false, misconceptionId: "C06-M7", value: "calling_attention" },
      ],
      solution: {
        steps: [
          t`Setting aside the listed business for an urgent matter, with 50 members' support, is an adjournment motion.`,
          t`A calling attention motion gets only a minister's statement, and Zero Hour is informal, with no such rule.`,
          t`A no-confidence motion also needs 50 members, but it asks whether the whole Council should go.`,
        ],
      },
    },
    {
      id: "C06-Q4",
      source: { kind: "pyqvault-practice", ref: "nda/government-structure-parliament-judiciary-and-constitutional-bodies/2024 Sep e72ff9e9" },
      stem: t`Which of the following committees of Parliament do NOT include any members of the Rajya Sabha? (1) the Public Accounts Committee; (2) the Estimates Committee; (3) the Committee on Public Undertakings.`,
      verify: { kind: "value", inputs: {  }, params: { q: "no_rs" } },
      options: [
        { key: "A", text: t`1 only`, correct: false, misconceptionId: "C06-M9", value: "one_only" },
        { key: "B", text: t`2 only`, correct: true, value: "two_only" },
        { key: "C", text: t`None of them`, correct: false, misconceptionId: "C06-M3", value: "none_of_them" },
        { key: "D", text: t`1, 2 and 3`, correct: false, misconceptionId: "C06-M8", value: "all_three" },
      ],
      solution: {
        steps: [
          t`The Estimates Committee has 30 members, all from the Lok Sabha.`,
          t`The PAC and the Committee on Public Undertakings each have 15 Lok Sabha and 7 Rajya Sabha members.`,
          t`So only the Estimates Committee has no Rajya Sabha members.`,
        ],
      },
    },
    {
      id: "C06-Q5",
      source: { kind: "pyqvault-practice", ref: "nda/government-structure-parliament-judiciary-and-constitutional-bodies/practice 273cb4ba" },
      stem: t`Which one of the following statements about the Public Accounts Committee is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "pac" } },
      options: [
        { key: "A", text: t`It examines the CAG's audit reports on the Union government's accounts.`, correct: true, value: "cag_reports" },
        { key: "B", text: t`All its members are elected by the Lok Sabha from among its own members.`, correct: false, misconceptionId: "C06-M8", value: "ls_only" },
        { key: "C", text: t`It examines the budget estimates and suggests economies in them.`, correct: false, misconceptionId: "C06-M9", value: "suggests_economies" },
        { key: "D", text: t`It is chaired by the Finance Minister, who answers for the accounts.`, correct: false, misconceptionId: "C06-M10", value: "fm_chairs" },
      ],
      solution: {
        steps: [
          t`The PAC examines the CAG's audit reports, which the President has laid before Parliament (Article 151).`,
          t`Suggesting economies in the estimates is the Estimates Committee's work.`,
          t`The PAC has 7 Rajya Sabha members, and no minister can be a member of it.`,
        ],
      },
    },
    {
      id: "C06-Q6",
      source: { kind: "pyqvault-practice", ref: "nda/government-structure-parliament-judiciary-and-constitutional-bodies/practice 33a88012" },
      stem: t`Which one of the following statements about the Estimates Committee of Parliament is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "estimates" } },
      options: [
        { key: "A", text: t`It examines the CAG's audit of money already spent.`, correct: false, misconceptionId: "C06-M9", value: "audit_reports" },
        { key: "B", text: t`It is chaired by a Union minister.`, correct: false, misconceptionId: "C06-M10", value: "minister_chairs" },
        { key: "C", text: t`It suggests economies in the estimates of spending.`, correct: true, value: "economies" },
        { key: "D", text: t`It has 15 members from each House.`, correct: false, misconceptionId: "C06-M3", value: "fifteen_each" },
      ],
      solution: {
        steps: [
          t`The Estimates Committee examines the estimates of spending and suggests economies in them.`,
          t`Examining the CAG's audit of money already spent is the PAC's work.`,
          t`All its 30 members are from the Lok Sabha; the Speaker appoints its chairman, and no minister can be a member.`,
        ],
      },
    },
  ],
};
