import type { Concept } from "../../../types.ts";
import * as F from "../figures.ts";

const t = String.raw;

export const c05: Concept = {
  id: "C05",
  status: "approved",
  hook: {
    prompt: t`In March 2002 the Rajya Sabha voted down the Prevention of Terrorism Bill, which the Lok Sabha had passed. A few days later the bill was passed anyway, and became law. How?`,
    reveal: t`The President called a joint sitting of the two Houses under Article 108. There a bill needs a majority of the members present and voting, and the Lok Sabha has about twice as many members as the Rajya Sabha. It was only the third joint sitting on a bill, after those of 1961 and 1978.`,
  },
  explanation: {
    intuition: [
      t`A **bill** is a proposed law; it becomes an **Act** once Parliament passes it and the President assents.`,
      t`Each House debates a bill in stages and may amend it, except that the Rajya Sabha only recommends changes to a Money Bill.`,
      t`An ordinary bill needs both Houses to pass it in the same form.`,
      t`On money matters the Lok Sabha, elected by the people, has the last word.`,
      t`When the Houses are stuck on an ordinary bill, they can meet together in a **joint sitting**.`,
      t`The President's assent is the last step, and the President's power to say no is limited.`,
    ],
    figure: F.billToAct,
    formal: [
      {
        title: "Kinds of bills",
        figure: F.billKinds,
        points: [
          t`A **government bill** is moved by a minister; a **private member's bill**, by an MP who is not a minister.`,
          t`An **ordinary bill** may be introduced in either House.`,
          t`The **Consolidated Fund of India** is the government's main account: its taxes and loans go into it.`,
          t`A **Money Bill** (Article 110) deals only with matters such as taxes, government borrowing and spending from the Consolidated Fund.`,
          t`A **Financial Bill** (Article 117) involves money but is not a Money Bill; both Houses pass it like an ordinary bill.`,
          t`A Constitution amendment bill (Article 368) is passed by each House on its own, by a special majority.`,
        ],
      },
      {
        title: "Stages in each House",
        figure: F.billStages,
        points: [
          t`**First reading**: the bill is introduced in the House and published.`,
          t`**Second reading**: the House discusses the bill's main ideas, and may send it to a **committee** of members to study.`,
          t`The House then takes the bill clause by clause, and members may move amendments (changes).`,
          t`**Third reading**: the House passes or rejects the bill as a whole.`,
          t`The bill then goes to the other House, which takes it through the same three readings.`,
          t`Once both Houses pass it in the same form, it goes to the President for assent.`,
        ],
      },
      {
        title: "A Money Bill",
        figure: F.moneyBill,
        points: [
          t`It can be introduced only in the Lok Sabha (Article 109(1)), and only on the President's recommendation (Article 117(1)).`,
          t`If a doubt arises whether a bill is a Money Bill, the Speaker decides, and the decision is final (Article 110(3)).`,
          t`Article 109: the Rajya Sabha must return it within 14 days, with or without **recommendations** (suggested changes).`,
          t`The Lok Sabha may accept or reject any of those recommendations.`,
          t`If the Rajya Sabha does not return it within 14 days, it is deemed passed by both Houses.`,
          t`So the Rajya Sabha cannot reject a Money Bill or change it on its own; it can only delay it, by up to 14 days.`,
        ],
      },
      {
        title: "Joint sitting: Article 108",
        figure: F.jointSitting,
        points: [
          t`A **deadlock** on an ordinary bill: the other House rejects it, they disagree on amendments, or six months pass without it passing there.`,
          t`Then the President may call a joint sitting: the two Houses meet together on that bill.`,
          t`The Speaker of the Lok Sabha presides over the joint sitting.`,
          t`The bill passes by a majority of the members of both Houses present and voting.`,
          t`There is no joint sitting on a Money Bill, or on a Constitution amendment bill.`,
          t`So far three bills have gone to joint sittings: Dowry Prohibition (1961), Banking Service Commission (Repeal) (1978), Prevention of Terrorism (2002).`,
        ],
      },
      {
        title: "The President's assent",
        figure: F.assentOptions,
        points: [
          t`Article 111: the President may give **assent** (approval) to a bill, or withhold it (refuse).`,
          t`The President may instead return an ordinary bill, with a message asking the Houses to reconsider it.`,
          t`If both Houses pass it again, with or without changes, the President must assent; so a bill is returned only once.`,
          t`A Money Bill cannot be returned: the President may only assent or withhold assent.`,
          t`Article 111 itself sets no time limit for the President to decide on an ordinary bill.`,
          t`Holding a bill without deciding is called a **pocket veto**: in 1986 President Zail Singh held back the Indian Post Office (Amendment) Bill.`,
        ],
      },
      {
        title: "The Budget",
        figure: F.budget,
        points: [
          t`Article 112: every year the **annual financial statement** (the budget) is laid before both Houses.`,
          t`It sets out the government's expected receipts and spending for the year.`,
          t`Some spending is **charged** on the Consolidated Fund: the President's emoluments, Supreme Court judges' salaries, and more.`,
          t`Under Article 113, charged spending may be discussed but is not put to the vote.`,
          t`The rest comes to the Lok Sabha alone as **demands for grants**, which it may pass, reduce or refuse.`,
          t`A **cut motion** is a member's motion to reduce a demand: to disapprove a policy, urge economy, or air a grievance.`,
        ],
      },
      {
        title: "Drawing the money",
        figure: F.consolidatedFund,
        points: [
          t`Article 114: the **Appropriation Bill** lets the government draw the granted and charged money.`,
          t`No money can be drawn from the Consolidated Fund of India except under a law made by Parliament.`,
          t`The Appropriation Bill is a Money Bill, so it starts in the Lok Sabha.`,
          t`Article 116: a **vote on account** grants money in advance for part of the year, until the budget is passed.`,
          t`Article 265: no tax may be collected without a law; the **Finance Bill** sets the year's taxes.`,
        ],
      },
    ],
    worked: {
      prompt: t`A Money Bill passed by the Lok Sabha reaches the Rajya Sabha on 2 March. On 10 March the Rajya Sabha returns it with two recommendations. The Lok Sabha accepts one and rejects the other. What happens next?`,
      steps: [
        t`The Rajya Sabha had to return the bill within 14 days of receiving it; 8 days is in time.`,
        t`The Lok Sabha may accept or reject any of the Rajya Sabha's recommendations.`,
        t`So the bill is deemed passed by both Houses, with only the one change the Lok Sabha accepted.`,
        t`It goes to the President, who may assent or withhold assent, but cannot return a Money Bill.`,
      ],
      answer: t`The bill is passed by both Houses with the one accepted change, and goes to the President, who cannot return it.`,
    },
    visualSpec: t`A flow chart of a bill's journey: tapping the Lok Sabha, the Rajya Sabha or the President shows what each can do to an ordinary bill and to a Money Bill.`,
  },
  misconceptions: [
    {
      id: "C05-M1",
      mistake: "Thinks a Money Bill may be introduced in either House, like an ordinary bill.",
      remediation: "A Money Bill, such as the Appropriation Bill, can be introduced only in the Lok Sabha, on the President's recommendation.",
      fallback: { kind: "none" },
    },
    {
      id: "C05-M2",
      mistake: "Thinks a Money Bill differs from an ordinary bill only in starting in the Lok Sabha: the Rajya Sabha may then reject or hold it, a deadlock goes to a joint sitting, and the President may return it.",
      remediation: "After the Lok Sabha passes a Money Bill, the Rajya Sabha can only delay it 14 days. No joint sitting is held on it, and the President cannot return it.",
      fallback: { kind: "none" },
    },
    {
      id: "C05-M3",
      mistake: "Thinks the Rajya Sabha has the same powers as the Lok Sabha over every bill and every vote, money included.",
      remediation: "On money the Lok Sabha has the last word: the Rajya Sabha cannot reject a Money Bill. At a joint sitting the members of both Houses vote together, so the larger Lok Sabha counts for more.",
      fallback: { kind: "concept", id: "C04" },
    },
    {
      id: "C05-M4",
      mistake: "Thinks a Money Bill that the Rajya Sabha does not return in 14 days lapses.",
      remediation: "Silence does not kill a Money Bill. If the Rajya Sabha does not return it within 14 days, it is deemed passed by both Houses.",
      fallback: { kind: "none" },
    },
    {
      id: "C05-M5",
      mistake: "Mixes up the joint sitting with the Constitution amendment procedure: thinks it can pass an amendment, by two-thirds of those voting.",
      remediation: "A joint sitting is only for an ordinary bill, passed by a simple majority of members present and voting. A Constitution amendment needs each House to pass it separately, by a special majority.",
      fallback: { kind: "none" },
    },
    {
      id: "C05-M6",
      mistake: "Thinks a joint sitting needs a majority of all the members of both Houses, present or not.",
      remediation: "Article 108(4) counts only the members present and voting: a majority of them passes the bill.",
      fallback: { kind: "none" },
    },
    {
      id: "C05-M7",
      mistake: "Thinks the President's refusal is final even after Parliament passes a returned bill again.",
      remediation: "Once both Houses pass a returned bill again, Article 111 says the President shall not withhold assent.",
      fallback: { kind: "none" },
    },
    {
      id: "C05-M8",
      mistake: "Thinks the President must sign every bill both Houses pass, with no choice at all.",
      remediation: "Article 111 lets the President assent, withhold assent, or return an ordinary bill once for reconsideration.",
      fallback: { kind: "none" },
    },
    {
      id: "C05-M9",
      mistake: "Thinks Parliament votes on every item of spending, charged expenditure included.",
      remediation: "Charged expenditure, such as Supreme Court judges' salaries, may be discussed but is not put to the vote (Article 113).",
      fallback: { kind: "none" },
    },
    {
      id: "C05-M10",
      mistake: "Thinks laying the budget before Parliament lets the government start spending.",
      remediation: "Money can be drawn from the Consolidated Fund only under a law: the Appropriation Act, or a vote on account until it passes.",
      fallback: { kind: "none" },
    },
  ],
  items: [
    {
      id: "C05-Q1",
      source: { kind: "pyqvault-practice", ref: "nda/government-structure-parliament-judiciary-and-constitutional-bodies/2026 Apr 0c432cc5" },
      stem: t`Consider the following statements: (1) A Money Bill shall not be introduced in the Rajya Sabha. (2) The Rajya Sabha cannot reject a Money Bill, but it can recommend changes to it. Which of the statements given above is/are correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "money_bill" } },
      options: [
        { key: "A", text: t`Neither 1 nor 2`, correct: false, misconceptionId: "C05-M3", value: "neither_true" },
        { key: "B", text: t`Both 1 and 2`, correct: true, value: "both_true" },
        { key: "C", text: t`2 only`, correct: false, misconceptionId: "C05-M1", value: "two_only" },
        { key: "D", text: t`1 only`, correct: false, misconceptionId: "C05-M2", value: "one_only" },
      ],
      solution: {
        steps: [
          t`Statement 1 is correct: Article 109 says a Money Bill shall not be introduced in the Rajya Sabha.`,
          t`Statement 2 is correct: the Rajya Sabha returns it within 14 days, with recommendations the Lok Sabha may reject.`,
          t`So the Rajya Sabha cannot reject a Money Bill; both statements are correct.`,
        ],
      },
    },
    {
      id: "C05-Q2",
      source: { kind: "pyqvault-practice", ref: "nda/government-structure-parliament-judiciary-and-constitutional-bodies/practice 46f836a7" },
      stem: t`A Money Bill passed by the Lok Sabha reaches the Rajya Sabha, which does not return it within 14 days. What happens to the bill?`,
      verify: { kind: "value", inputs: {  }, params: { q: "fourteen_days" } },
      options: [
        { key: "A", text: t`The President may call a joint sitting of the two Houses to decide it.`, correct: false, misconceptionId: "C05-M2", value: "joint_sitting_called" },
        { key: "B", text: t`Nothing yet: the Rajya Sabha may take as long as it needs to vote on it.`, correct: false, misconceptionId: "C05-M3", value: "no_time_limit" },
        { key: "C", text: t`It lapses, and must be introduced afresh in the Lok Sabha.`, correct: false, misconceptionId: "C05-M4", value: "bill_lapses" },
        { key: "D", text: t`It is deemed passed by both Houses, in the form the Lok Sabha passed it.`, correct: true, value: "deemed_passed" },
      ],
      solution: {
        steps: [
          t`Article 109 gives the Rajya Sabha 14 days to return a Money Bill.`,
          t`If it does not, the bill is deemed passed by both Houses, in the form the Lok Sabha passed it.`,
          t`No joint sitting is held on a Money Bill.`,
        ],
      },
    },
    {
      id: "C05-Q3",
      source: { kind: "pyqvault-practice", ref: "nda/government-structure-parliament-judiciary-and-constitutional-bodies/practice 90f5f9ab" },
      stem: t`In which one of the following cases can the President call a joint sitting of the two Houses under Article 108?`,
      verify: { kind: "value", inputs: {  }, params: { q: "js_when" } },
      options: [
        { key: "A", text: t`The Rajya Sabha has not passed an ordinary bill six months after receiving it from the Lok Sabha.`, correct: true, value: "ordinary_six_months" },
        { key: "B", text: t`The Rajya Sabha has not passed a Money Bill six months after receiving it from the Lok Sabha.`, correct: false, misconceptionId: "C05-M2", value: "money_six_months" },
        { key: "C", text: t`The Rajya Sabha rejects a Money Bill that the Lok Sabha has passed.`, correct: false, misconceptionId: "C05-M3", value: "money_rejected" },
        { key: "D", text: t`The Rajya Sabha rejects a Constitution amendment bill that the Lok Sabha has passed.`, correct: false, misconceptionId: "C05-M5", value: "amendment_rejected" },
      ],
      solution: {
        steps: [
          t`Article 108 covers ordinary bills: rejection, disagreement on amendments, or six months without passing.`,
          t`A Money Bill is deemed passed after 14 days, and the Rajya Sabha cannot reject it, so no joint sitting arises.`,
          t`A Constitution amendment bill must pass each House separately; a joint sitting cannot pass it.`,
        ],
      },
    },
    {
      id: "C05-Q4",
      source: { kind: "pyqvault-practice", ref: "nda/government-structure-parliament-judiciary-and-constitutional-bodies/practice 32c59b86" },
      stem: t`At a joint sitting of the two Houses of Parliament, an ordinary bill is passed by`,
      verify: { kind: "value", inputs: {  }, params: { q: "js_majority" } },
      options: [
        { key: "A", text: t`two-thirds of the members of both Houses present and voting`, correct: false, misconceptionId: "C05-M5", value: "two_thirds_pv" },
        { key: "B", text: t`a majority of the total membership of both Houses`, correct: false, misconceptionId: "C05-M6", value: "total_members" },
        { key: "C", text: t`a majority of the members of both Houses present and voting`, correct: true, value: "present_voting" },
        { key: "D", text: t`a majority of the members present and voting in each House, counted separately`, correct: false, misconceptionId: "C05-M3", value: "each_house" },
      ],
      solution: {
        steps: [
          t`Article 108(4): at a joint sitting the bill needs a majority of the members of both Houses present and voting.`,
          t`The two Houses vote together, not separately, and only a simple majority is needed.`,
        ],
      },
    },
    {
      id: "C05-Q5",
      source: { kind: "authored" },
      stem: t`Consider the following statements about bills passed by both Houses: (1) The President may return an ordinary bill to Parliament for reconsideration. (2) If Parliament passes the returned bill again, the President may still withhold assent. (3) The President may return a Money Bill to Parliament for reconsideration. Which of the statements given above is/are correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "assent" } },
      options: [
        { key: "A", text: t`1 only`, correct: true, value: "one_only" },
        { key: "B", text: t`1 and 3 only`, correct: false, misconceptionId: "C05-M2", value: "one_three" },
        { key: "C", text: t`1 and 2 only`, correct: false, misconceptionId: "C05-M7", value: "one_two" },
        { key: "D", text: t`None of them`, correct: false, misconceptionId: "C05-M8", value: "none_true" },
      ],
      solution: {
        steps: [
          t`Statement 1 is correct: Article 111 lets the President return an ordinary bill once for reconsideration.`,
          t`Statement 2 is wrong: if both Houses pass it again, the President must assent.`,
          t`Statement 3 is wrong: a Money Bill cannot be returned; the President may only assent or withhold.`,
        ],
      },
    },
    {
      id: "C05-Q6",
      source: { kind: "pyqvault-practice", ref: "nda/government-structure-parliament-judiciary-and-constitutional-bodies/practice 9aacfbf0" },
      stem: t`Which one of the following statements about the Union Budget is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "budget" } },
      options: [
        { key: "A", text: t`No money can be drawn from the Consolidated Fund of India without a law made by Parliament.`, correct: true, value: "law_needed" },
        { key: "B", text: t`The Appropriation Bill may be introduced in the Rajya Sabha first.`, correct: false, misconceptionId: "C05-M1", value: "rs_first" },
        { key: "C", text: t`The Lok Sabha votes every year on the salaries of Supreme Court judges.`, correct: false, misconceptionId: "C05-M9", value: "judges_voted" },
        { key: "D", text: t`Once the budget is laid before Parliament, the Finance Minister may draw on the Consolidated Fund.`, correct: false, misconceptionId: "C05-M10", value: "fm_draws" },
      ],
      solution: {
        steps: [
          t`Money is drawn from the Consolidated Fund only under a law: the Appropriation Act, passed after the demands are voted.`,
          t`The Appropriation Bill is a Money Bill, so it starts in the Lok Sabha.`,
          t`Supreme Court judges' salaries are charged expenditure, which is not put to the vote.`,
        ],
      },
    },
  ],
};
