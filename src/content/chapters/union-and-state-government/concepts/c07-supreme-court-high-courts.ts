import type { Concept } from "../../../types.ts";
import * as F from "../figures.ts";

const t = String.raw;

export const c07: Concept = {
  id: "C07",
  status: "approved",
  hook: {
    prompt: t`The United States has two separate sets of courts: federal courts, and each state's own courts, with their own highest court. India is also a union of states. Does it have two sets of courts too?`,
    reveal: t`No. India has one integrated judiciary: subordinate courts, then the High Courts, then the Supreme Court at the top. The same ladder of courts applies both Union and state laws.`,
  },
  explanation: {
    intuition: [
      t`The **judiciary** is the system of courts that settles disputes and says what the law means.`,
      t`India has an **integrated judiciary**: one ladder of courts for the whole country.`,
      t`Subordinate courts, such as district courts, are at the bottom; the High Courts stand above them.`,
      t`The **Supreme Court** is at the top, and the law it declares binds every court in India (Article 141).`,
      t`The President appoints Supreme Court and High Court judges, but removes one only after both Houses ask for it.`,
      t`Courts can strike down a law or an order that breaks the Constitution: this is **judicial review**.`,
    ],
    figure: F.courtLadder,
    formal: [
      {
        title: "The Supreme Court: Article 124",
        points: [
          t`Article 124: there shall be a Supreme Court of India, with a Chief Justice of India and other judges.`,
          t`The Constitution first allowed seven other judges; Parliament may raise the number by law, and has done so.`,
          t`Article 130: the Court sits in Delhi, or elsewhere as the Chief Justice decides with the President's approval.`,
          t`The Supreme Court was set up by the Constitution itself, and began work in January 1950.`,
        ],
      },
      {
        title: "Appointing the judges",
        figure: F.judgeAppointment,
        points: [
          t`Article 124(2): the President appoints every Supreme Court judge, the Chief Justice included, by a warrant under the President's hand and seal.`,
          t`Before appointing, the President consults such judges of the Supreme Court and High Courts as the President thinks fit.`,
          t`For any judge other than the Chief Justice, the Chief Justice of India must always be consulted.`,
          t`In the **Judges cases** (1981, 1993, 1998) the Supreme Court ruled on what this consultation means.`,
          t`Since 1993, names come from a **collegium** of the Chief Justice and senior judges, which recommends but appoints no one.`,
          t`The 99th Amendment (2014) set up a National Judicial Appointments Commission instead; the Court struck it down in 2015.`,
        ],
      },
      {
        title: "Who can be a judge",
        figure: F.judgeQualification,
        points: [
          t`A Supreme Court judge must be a citizen of India and pass one of three tests.`,
          t`At least five years as a judge of a High Court, or ten years as an advocate of a High Court.`,
          t`Or be, in the President's opinion, a **distinguished jurist**: an eminent scholar of law.`,
          t`A Supreme Court judge holds office until the age of 65.`,
          t`A High Court judge holds office until the age of 62.`,
          t`A judge may resign earlier by writing to the President.`,
        ],
      },
      {
        title: "Removing a judge",
        figure: F.judgeRemoval,
        points: [
          t`Article 124(4): a judge is removed only by the President's order, after an address by each House of Parliament.`,
          t`An **address** here is a formal request to the President, passed by a House, to remove the judge.`,
          t`The grounds are 'proved misbehaviour or incapacity'.`,
          t`Each House must pass it by a **special majority**: a majority of its total membership, and two-thirds of those present and voting.`,
          t`The Judges (Inquiry) Act 1968: once a removal motion is admitted, a three-member committee inquires into the charges before any vote.`,
          t`A High Court judge is removed in the same way as a Supreme Court judge.`,
        ],
      },
      {
        title: "Keeping judges independent",
        points: [
          t`Parliament fixes judges' salaries by law; a Supreme Court judge's salary is charged on the Consolidated Fund of India.`,
          t`**Charged** spending is not put to the vote of Parliament each year, though it may be discussed.`,
          t`A High Court judge's salary is charged on the Consolidated Fund of the state.`,
          t`Article 125: a judge's privileges, allowances, leave and pension cannot be varied to the judge's disadvantage after appointment.`,
          t`The exception: in a **financial emergency**, the President may order judges' salaries and allowances cut (Article 360(4)(b)).`,
          t`Article 121: Parliament may not discuss a judge's conduct in office, except on a motion for removal.`,
        ],
      },
      {
        title: "What the Supreme Court hears",
        figure: F.jurisdiction,
        points: [
          t`A court's **jurisdiction** is the range of cases it has the power to hear.`,
          t`**Original** (Article 131): legal disputes between the Centre and states, or between states, start in the Supreme Court alone (river-water disputes excepted, Article 262).`,
          t`**Writ** (Article 32): a person whose Fundamental Right is violated may go straight to the Supreme Court.`,
          t`**Appellate** (Articles 132 to 134): it hears appeals from High Courts in constitutional, civil and criminal cases.`,
          t`Article 136: it may grant **special leave** to appeal against any court or tribunal's decision, except military ones.`,
        ],
      },
      {
        title: "Advice, record and review",
        points: [
          t`**Advisory** (Article 143): the President may refer a question of law or fact of public importance to the Court.`,
          t`The Court may give its opinion, but the opinion does not bind the President.`,
          t`Article 129: it is a **court of record**: its judgments are kept as evidence and cited as precedent.`,
          t`A court of record can punish **contempt** of itself: disobeying or insulting the court.`,
          t`Article 137: the Court may **review** (re-examine) its own judgments and orders.`,
          t`High Courts are courts of record too, under Article 215.`,
        ],
      },
      {
        title: "The High Courts",
        figure: F.highCourts,
        points: [
          t`Article 214: there shall be a High Court for each state.`,
          t`Article 231: Parliament may by law set up a common High Court for two or more states, such as the Punjab and Haryana High Court.`,
          t`The President appoints High Court judges, after consulting the Chief Justice of India and the Governor, among others.`,
          t`Article 222: the President may transfer a judge to another High Court, after consulting the Chief Justice of India.`,
          t`Article 227: a High Court superintends all courts and tribunals in its territory, except military ones.`,
          t`District judges are appointed by the Governor, in consultation with the High Court (Article 233).`,
        ],
      },
      {
        title: "Judicial review and PIL",
        figure: F.writs,
        points: [
          t`**Judicial review** is a court's power to strike down a law or order that breaks the Constitution.`,
          t`Article 13: a law that takes away or cuts down a Fundamental Right is void, to the extent of the conflict.`,
          t`Article 32 (Supreme Court) and Article 226 (High Courts) let courts enforce rights by writs.`,
          t`Article 226 is wider: a High Court may issue writs for Fundamental Rights and 'for any other purpose'.`,
          t`In a **public interest litigation** (PIL), a public-minded person or group goes to court for people who cannot go themselves.`,
          t`The Supreme Court began hearing such cases in the late 1970s, at times treating a letter as a petition.`,
        ],
      },
    ],
    worked: {
      prompt: t`Three Indian citizens are considered for the Supreme Court. A has been an advocate of the Bombay High Court for 8 years. B, aged 60, has been a judge of the Patna High Court for 6 years. C is a professor of law whom the President thinks a distinguished jurist. Who is qualified, and until what age could B serve?`,
      steps: [
        t`An advocate needs ten years at a High Court; A has only 8, so A is not qualified.`,
        t`A High Court judge needs five years; B has 6, so B is qualified.`,
        t`A distinguished jurist, in the President's opinion, is qualified; so C is qualified.`,
        t`As a High Court judge, B would retire at 62; as a Supreme Court judge, B could serve until 65.`,
      ],
      answer: t`B and C are qualified; A is not. Appointed to the Supreme Court, B could serve until 65.`,
    },
    visualSpec: t`A ladder of courts: subordinate courts, High Courts and the Supreme Court; tapping each rung shows who appoints its judges, their retirement age and the cases it hears.`,
  },
  misconceptions: [
    {
      id: "C07-M1",
      mistake: "Thinks the Supreme Court only hears appeals: every matter reaches it from a lower court.",
      remediation: "The Supreme Court also hears some matters first: Centre-state disputes (Article 131), writ petitions (Article 32) and the President's references (Article 143).",
      fallback: { kind: "none" },
    },
    {
      id: "C07-M2",
      mistake: "Thinks every case that starts in the Supreme Court is a writ petition under Article 32.",
      remediation: "Article 32 is for a person whose Fundamental Right is violated. A dispute between the Centre and a state is original jurisdiction, under Article 131.",
      fallback: { kind: "ext", topic: "Writs under Article 32 and Article 226 (Rights and Local Government)" },
    },
    {
      id: "C07-M3",
      mistake: "Mixes up original jurisdiction (Article 131) with advisory jurisdiction (Article 143).",
      remediation: "Article 131 is for disputes between governments, settled by a binding judgment. Article 143 is the President's reference alone, answered by an opinion that does not bind.",
      fallback: { kind: "none" },
    },
    {
      id: "C07-M4",
      mistake: "Thinks the Supreme Court's opinion under Article 143 binds the President, like a judgment.",
      remediation: "Under Article 143 the Court may give its opinion on the President's question, but the opinion does not bind the President.",
      fallback: { kind: "none" },
    },
    {
      id: "C07-M5",
      mistake: "Thinks the judiciary runs itself: appoints and removes its own judges, fixes their pay and sets up courts.",
      remediation: "The President appoints judges and, after Parliament's address, removes them; Parliament fixes their salaries and sets up a common High Court by law. The collegium only recommends names.",
      fallback: { kind: "none" },
    },
    {
      id: "C07-M6",
      mistake: "Thinks Parliament chooses Supreme Court judges, since Parliament has a say in removing them.",
      remediation: "The President appoints every Supreme Court judge (Article 124), on the collegium's recommendation. Parliament has a part only in removal, through the special address.",
      fallback: { kind: "none" },
    },
    {
      id: "C07-M7",
      mistake: "Thinks the President, who appoints judges, controls them alone: can remove them, cut their pay or set up courts by order.",
      remediation: "The President removes a judge only after Parliament's special address, may cut salaries only in a financial emergency, and a common High Court is set up by Parliament's law.",
      fallback: { kind: "none" },
    },
    {
      id: "C07-M8",
      mistake: "Thinks any change to how the courts are set up needs an amendment to the Constitution.",
      remediation: "Article 231 lets Parliament set up a common High Court by an ordinary law. No amendment is needed.",
      fallback: { kind: "none" },
    },
    {
      id: "C07-M9",
      mistake: "Thinks a High Court belongs to its state, so the Governor appoints its judges.",
      remediation: "The President appoints High Court judges, after consulting the Chief Justice of India and the Governor. The Governor appoints district judges, not High Court judges.",
      fallback: { kind: "none" },
    },
    {
      id: "C07-M10",
      mistake: "Thinks judges' salaries are voted each year, like most government spending.",
      remediation: "Judges' salaries are charged on the Consolidated Fund (of India for the Supreme Court, of the state for a High Court), so they are not put to the vote.",
      fallback: { kind: "ext", topic: "the Consolidated Fund and charged expenditure" },
    },
  ],
  items: [
    {
      id: "C07-Q1",
      source: { kind: "pyqvault-practice", ref: "nda/government-structure-parliament-judiciary-and-constitutional-bodies/2022 Apr a38c8a92" },
      stem: t`The Government of India and a state government dispute a power that each claims under the Constitution. In which of its jurisdictions does the Supreme Court hear this dispute?`,
      verify: { kind: "value", inputs: {  }, params: { q: "centre_state" } },
      options: [
        { key: "A", text: t`Writ jurisdiction, under Article 32`, correct: false, misconceptionId: "C07-M2", value: "writ_32" },
        { key: "B", text: t`Advisory jurisdiction, under Article 143`, correct: false, misconceptionId: "C07-M3", value: "advisory_143" },
        { key: "C", text: t`Original jurisdiction, under Article 131`, correct: true, value: "original_131" },
        { key: "D", text: t`Appellate jurisdiction, under Article 132`, correct: false, misconceptionId: "C07-M1", value: "appellate_132" },
      ],
      solution: {
        steps: [
          t`A dispute between the Government of India and a state comes under Article 131.`,
          t`Article 131 gives the Supreme Court original jurisdiction: the case begins there and in no other court.`,
          t`Article 32 is for Fundamental Rights, and Article 143 for the President's questions.`,
        ],
      },
    },
    {
      id: "C07-Q2",
      source: { kind: "pyqvault-practice", ref: "nda/government-structure-parliament-judiciary-and-constitutional-bodies/practice 5dc76e38" },
      stem: t`Consider the following statements about Article 143 of the Constitution: (1) Only the President can refer a question to the Supreme Court for its opinion. (2) The opinion that the Court gives binds the President. Which of the statements given above is/are correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "art143" } },
      options: [
        { key: "A", text: t`Neither 1 nor 2`, correct: false, misconceptionId: "C07-M1", value: "neither_true" },
        { key: "B", text: t`2 only`, correct: false, misconceptionId: "C07-M3", value: "two_only" },
        { key: "C", text: t`Both 1 and 2`, correct: false, misconceptionId: "C07-M4", value: "both_true" },
        { key: "D", text: t`1 only`, correct: true, value: "one_only" },
      ],
      solution: {
        steps: [
          t`Statement 1 is correct: Article 143 lets only the President refer a question to the Court.`,
          t`Statement 2 is wrong: the Court's opinion does not bind the President.`,
        ],
      },
    },
    {
      id: "C07-Q3",
      source: { kind: "pyqvault-practice", ref: "nda/government-structure-parliament-judiciary-and-constitutional-bodies/2018 Sep 5182a564" },
      stem: t`Consider the following statements about judges of the Supreme Court: (1) Under Article 124, every judge, the Chief Justice of India included, is appointed by the President. (2) A judge can be removed only by the President's order, after each House of Parliament passes an address for it by a special majority. Which of the statements given above is/are correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "appoint_remove" } },
      options: [
        { key: "A", text: t`1 only`, correct: false, misconceptionId: "C07-M7", value: "one_only" },
        { key: "B", text: t`Both 1 and 2`, correct: true, value: "both_true" },
        { key: "C", text: t`Neither 1 nor 2`, correct: false, misconceptionId: "C07-M5", value: "neither_true" },
        { key: "D", text: t`2 only`, correct: false, misconceptionId: "C07-M6", value: "two_only" },
      ],
      solution: {
        steps: [
          t`Statement 1 is correct: Article 124(2) has the President appoint every judge; the collegium only recommends.`,
          t`Statement 2 is correct: Article 124(4) needs an address by each House, passed by a special majority.`,
          t`The grounds are proved misbehaviour or incapacity; then the President orders the removal.`,
        ],
      },
    },
    {
      id: "C07-Q4",
      source: { kind: "authored" },
      stem: t`Which one of the following statements about the salaries of Supreme Court judges is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "salaries" } },
      options: [
        { key: "A", text: t`They are charged on the Consolidated Fund of India, at rates fixed by Parliament's law.`, correct: true, value: "charged_cfi" },
        { key: "B", text: t`The Supreme Court fixes them itself, so that no one else can change them.`, correct: false, misconceptionId: "C07-M5", value: "court_fixes" },
        { key: "C", text: t`The President may reduce them at will, since the President appoints the judges.`, correct: false, misconceptionId: "C07-M7", value: "president_cuts" },
        { key: "D", text: t`Parliament votes on them each year, along with the rest of the Budget.`, correct: false, misconceptionId: "C07-M10", value: "voted_yearly" },
      ],
      solution: {
        steps: [
          t`Parliament fixes the salaries by law, and they are charged on the Consolidated Fund of India.`,
          t`Charged spending is not put to Parliament's vote each year.`,
          t`The President may order them cut only in a financial emergency.`,
        ],
      },
    },
    {
      id: "C07-Q5",
      source: { kind: "authored" },
      stem: t`Which one of the following statements about the judges of a High Court is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "hc_judges" } },
      options: [
        { key: "A", text: t`They hold office during the pleasure of the President, who may therefore remove them at any time.`, correct: false, misconceptionId: "C07-M7", value: "pleasure" },
        { key: "B", text: t`The Governor of their state appoints them, after consulting the High Court's own Chief Justice.`, correct: false, misconceptionId: "C07-M9", value: "governor_appoints" },
        { key: "C", text: t`Their salaries are voted each year by the state's Legislative Assembly, along with its budget.`, correct: false, misconceptionId: "C07-M10", value: "state_votes_pay" },
        { key: "D", text: t`The President may transfer one to another High Court, after consulting the Chief Justice of India.`, correct: true, value: "transfer_222" },
      ],
      solution: {
        steps: [
          t`Article 222: the President may transfer a High Court judge, after consulting the Chief Justice of India.`,
          t`The President, not the Governor, appoints High Court judges; they serve until 62 and are removed only like Supreme Court judges.`,
          t`Their salaries are charged on the state's Consolidated Fund, so they are not voted.`,
        ],
      },
    },
    {
      id: "C07-Q6",
      source: { kind: "pyqvault-practice", ref: "nda/government-structure-parliament-judiciary-and-constitutional-bodies/2020 Apr 3fa6bd2a" },
      stem: t`A common High Court for two or more states can be set up by`,
      verify: { kind: "value", inputs: {  }, params: { q: "common_hc" } },
      options: [
        { key: "A", text: t`a law passed by Parliament`, correct: true, value: "parliament_law" },
        { key: "B", text: t`an order of the Supreme Court`, correct: false, misconceptionId: "C07-M5", value: "sc_order" },
        { key: "C", text: t`an order of the President`, correct: false, misconceptionId: "C07-M7", value: "president_order" },
        { key: "D", text: t`an amendment to the Constitution`, correct: false, misconceptionId: "C07-M8", value: "amendment" },
      ],
      solution: {
        steps: [
          t`Article 214 provides a High Court for each state.`,
          t`But Article 231 lets Parliament, by an ordinary law, set up a common High Court for two or more states.`,
        ],
      },
    },
  ],
};
