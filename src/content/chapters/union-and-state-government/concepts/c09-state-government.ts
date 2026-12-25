import type { Concept } from "../../../types.ts";
import * as F from "../figures.ts";

const t = String.raw;

export const c09: Concept = {
  id: "C09",
  status: "approved",
  hook: {
    prompt: t`A state's Legislative Assembly passes a bill and sends it to the Governor. The Governor neither signs it nor sends it back, but forwards it to the President in New Delhi. Can a Governor do that?`,
    reveal: t`Yes. Article 200 lets the Governor reserve a state bill for the President's consideration. Under Article 201 the President then assents, withholds assent or, for a bill other than a Money Bill, has it sent back for reconsideration.`,
  },
  explanation: {
    intuition: [
      t`Each state has a government shaped much like the Union's.`,
      t`The **Governor** is the state's formal head, as the President is the Union's.`,
      t`The **Chief Minister** leads the state's **Council of Ministers**, the body that really runs the government.`,
      t`The state's **legislature**, its law-making body, is the Governor and one or two Houses.`,
      t`Every state has a **Legislative Assembly** (Vidhan Sabha), elected directly by the people.`,
      t`Some states also have a **Legislative Council** (Vidhan Parishad), a smaller upper House.`,
    ],
    figure: F.stateGovernment,
    formal: [
      {
        title: "Appointing the Governor",
        points: [
          t`Article 153: each state has a Governor; the 7th Amendment (1956) lets one person be Governor of two or more states.`,
          t`Article 154: the state's executive power is vested in the Governor.`,
          t`Article 155: the President appoints the Governor, by warrant under the President's hand and seal.`,
          t`Article 157: a Governor must be a citizen of India who has completed 35 years of age.`,
          t`Article 158: a Governor may not be a member of Parliament or of any state legislature.`,
          t`The Governor takes an oath before the High Court's Chief Justice or, in the Chief Justice's absence, its senior-most judge (Article 159).`,
        ],
      },
      {
        title: "Term and removal",
        points: [
          t`Article 156: the Governor holds office **during the pleasure of the President**, that is, for as long as the President wishes.`,
          t`The term is five years from taking office, but the President may remove the Governor sooner.`,
          t`After five years, a Governor stays in office until the successor takes over.`,
          t`The Constitution gives no grounds or procedure for removing a Governor, and no impeachment.`,
          t`The President acts on the Union Council of Ministers' advice in appointing and removing Governors.`,
          t`A Governor may also resign, by writing to the President.`,
        ],
      },
      {
        title: "Advice and discretion",
        figure: F.governorAdvice,
        points: [
          t`Article 163: a Council of Ministers headed by the Chief Minister aids and advises the Governor.`,
          t`The exception is a function the Constitution leaves to the Governor's **discretion**: the Governor's own judgement.`,
          t`Reserving a bill for the President is usually counted as one such matter.`,
          t`Another is the Governor's report to the President, which can lead to President's rule (Article 356).`,
          t`Some Governors have **special responsibilities** under articles such as 371 and 371A, for development boards or law and order.`,
          t`Ordinances and pardons are not such matters: there the Governor acts on the ministers' advice.`,
        ],
      },
      {
        title: "Ordinances and bills",
        figure: F.governorBill,
        points: [
          t`Article 213: unless the legislature is in session, the Governor may issue an **ordinance**, a temporary law.`,
          t`It lapses six weeks after the legislature meets again, or sooner if disapproved or withdrawn by the Governor.`,
          t`Article 200: for a bill the legislature has passed, the Governor may assent, withhold assent, or reserve it for the President.`,
          t`The Governor may also return a bill, other than a Money Bill, asking the House to reconsider it.`,
          t`If the House passes the returned bill again, the Governor shall not withhold assent.`,
          t`A bill that would endanger the position of the High Court must be reserved for the President.`,
        ],
      },
      {
        title: "Pardons: Article 161",
        figure: F.pardonGovernor,
        points: [
          t`Article 161: a Governor may pardon, reprieve, respite or remit a punishment, or suspend, remit or commute a sentence.`,
          t`To **commute** a sentence is to replace it with a lighter one, such as death with life imprisonment.`,
          t`The power covers offences against laws on matters within the state's executive power.`,
          t`For a death sentence, Article 72(1)(c) gives the President power too; Article 72(3) expressly keeps the Governor's power to suspend, remit or commute it.`,
          t`Unlike the President, a Governor cannot pardon a sentence passed by a court martial.`,
          t`The Governor uses this power on the advice of the state's Council of Ministers.`,
        ],
      },
      {
        title: "The Chief Minister",
        figure: F.chiefMinister,
        points: [
          t`Article 164: the Governor appoints the Chief Minister, and the other ministers on the Chief Minister's advice.`,
          t`By convention the Governor appoints the leader of the majority in the Legislative Assembly.`,
          t`Ministers hold office during the Governor's pleasure; in practice, the Chief Minister can have any minister dropped.`,
          t`The Council of Ministers is **collectively responsible** to the Legislative Assembly: it lasts only while the Assembly supports it.`,
          t`A non-member may be a minister for six consecutive months, but must become a member of the legislature within that time (Article 164(4)).`,
          t`Under the 91st Amendment (2003), the ministers, Chief Minister included, number at most 15% of the Assembly, and at least 12.`,
        ],
      },
      {
        title: "The Legislative Assembly",
        points: [
          t`Article 168: a state's legislature is the Governor and one House, or in some states two Houses.`,
          t`The **Legislative Assembly** is directly elected, from territorial constituencies.`,
          t`Article 170: as a rule it has at most 500 and at least 60 members; a few small states have fewer.`,
          t`Its term is five years from its first meeting, unless dissolved sooner or extended during an Emergency (Article 172).`,
          t`A member must be a citizen, at least 25 for the Assembly and 30 for the Council (Article 173).`,
          t`A Money Bill may be introduced only in the Assembly, not in the Council (Article 198).`,
        ],
      },
      {
        title: "The Legislative Council",
        figure: F.stateHouses,
        points: [
          t`Article 169 lets Parliament create or abolish a state's Legislative Council, at the Assembly's request.`,
          t`Article 171: a Council may have at most one-third as many members as the Assembly.`,
          t`Article 171 also says a Council shall in no case have fewer than 40 members.`,
          t`A Council is not subject to dissolution: about one-third of its members retire every second year (Article 172).`,
        ],
      },
      {
        title: "Who sits in the Council",
        figure: F.councilMembers,
        points: [
          t`Article 171(3): about a third are elected by local bodies, such as municipalities.`,
          t`About a twelfth are elected by graduates, and about a twelfth by teachers.`,
          t`About a third are elected by the MLAs, from among people who are not MLAs.`,
          t`These elections use proportional representation by single transferable vote.`,
          t`The Governor nominates the rest, people with knowledge of literature, science, art, the co-operative movement or social service.`,
        ],
      },
      {
        title: "When the two Houses differ",
        figure: F.stateHousesDiffer,
        points: [
          t`Article 197: if the Council rejects an Assembly bill, or holds it three months, the Assembly may pass it again.`,
          t`The second time, the Council can hold it one month at most; then it counts as passed by both Houses.`,
          t`A state has no joint sitting of its two Houses, unlike Parliament under Article 108.`,
          t`On a Money Bill the Council can only make recommendations, within 14 days; the Assembly may accept or reject them.`,
          t`A bill that begins in the Council and is rejected by the Assembly ends there.`,
          t`So the Assembly prevails: the Council can delay an Assembly bill, but not block it.`,
        ],
      },
    ],
    worked: {
      prompt: t`A state's Legislative Assembly has 180 members, and Parliament creates a Legislative Council for the state. Between what sizes may the Council be set, and if it has the largest size, how many members retire every second year?`,
      steps: [
        t`Article 171 caps the Council at one-third of the Assembly: $180 \div 3 = 60$.`,
        t`It also says the Council shall in no case have fewer than 40 members.`,
        t`So the Council may have from 40 to 60 members.`,
        t`As nearly as possible one-third retire every second year: with 60 members, $60 \div 3 = 20$.`,
      ],
      answer: t`From 40 to 60 members; with 60, 20 members retire every second year.`,
    },
    visualSpec: t`A map of a state's government: tapping the Governor, the Chief Minister, the Assembly or the Council shows who appoints or elects it and to whom it answers.`,
  },
  misconceptions: [
    {
      id: "C09-M1",
      mistake: "Thinks the Governor is the state Assembly's officer: elected by the MLAs, removable by them, and needing their approval.",
      remediation: "The President appoints the Governor, who holds office during the President's pleasure. The Assembly neither elects nor removes the Governor, and a pardon needs no vote of the Assembly.",
      fallback: { kind: "none" },
    },
    {
      id: "C09-M2",
      mistake: "Thinks the Governor is chosen and removed like the President: by an electoral college, and by impeachment.",
      remediation: "The President is elected and can be impeached, but the President appoints the Governor (Article 155), who holds office during the President's pleasure (Article 156). A Governor is not impeached.",
      fallback: { kind: "none" },
    },
    {
      id: "C09-M3",
      mistake: "Thinks only the President can settle a state's big questions: act on its death sentences, hold its ministry to account, decide between its Houses.",
      remediation: "A Governor may also commute a death sentence (Article 161), the state ministry answers to the Legislative Assembly, and the Assembly prevails over the Council. The President comes in only where the Constitution says, as with a reserved bill.",
      fallback: { kind: "none" },
    },
    {
      id: "C09-M4",
      mistake: "Thinks the Governor acts on their own judgement in everything, pardons and bills alike.",
      remediation: "The Governor acts on the ministers' advice (Article 163), pardons included, except where the Constitution leaves a matter to discretion. And Article 200 requires the Governor to reserve a bill that would endanger the High Court's position.",
      fallback: { kind: "none" },
    },
    {
      id: "C09-M5",
      mistake: "Thinks the state ministry answers to the Governor, because ministers hold office during the Governor's pleasure.",
      remediation: "Ministers hold office during the Governor's pleasure, but the Council of Ministers is collectively responsible to the Legislative Assembly (Article 164(2)).",
      fallback: { kind: "none" },
    },
    {
      id: "C09-M6",
      mistake: "Thinks the Governor can return a Money Bill for reconsideration, like any other bill.",
      remediation: "Article 200 lets the Governor return only a bill that is not a Money Bill. A Money Bill may be assented to, have assent withheld, or be reserved, but not returned.",
      fallback: { kind: "none" },
    },
    {
      id: "C09-M7",
      mistake: "Thinks Article 200 sets the Governor no limits: any bill may be returned, and no bill must be reserved.",
      remediation: "Article 200 has two limits: a Money Bill cannot be returned, and a bill that would endanger the High Court's position must be reserved for the President.",
      fallback: { kind: "none" },
    },
    {
      id: "C09-M8",
      mistake: "Thinks a state settles a deadlock between its Houses by a joint sitting, as Parliament does.",
      remediation: "A state has no joint sitting. Under Article 197 the Assembly passes the bill again, and the Council can then hold it only one month more.",
      fallback: { kind: "none" },
    },
    {
      id: "C09-M9",
      mistake: "Thinks the Legislative Council is an equal partner of the Assembly: the ministry answers to both, and a bill needs both.",
      remediation: "The ministry is responsible to the Legislative Assembly alone, and the Council can only delay a bill the Assembly has passed. The Assembly prevails.",
      fallback: { kind: "none" },
    },
    {
      id: "C09-M10",
      mistake: "Thinks the Chief Minister, as the state's real head, picks and removes the Governor.",
      remediation: "It is the other way round: the Governor appoints the Chief Minister. The President appoints the Governor, who holds office during the President's pleasure.",
      fallback: { kind: "none" },
    },
  ],
  items: [
    {
      id: "C09-Q1",
      source: { kind: "pyqvault-practice", ref: "nda/government-structure-parliament-judiciary-and-constitutional-bodies/practice 76603ffe" },
      stem: t`A state's Governor takes office by`,
      verify: { kind: "value", inputs: {  }, params: { q: "appoint" } },
      options: [
        { key: "A", text: t`election by MPs and MLAs, as the President is elected`, correct: false, misconceptionId: "C09-M2", value: "elected_like_president" },
        { key: "B", text: t`appointment by the state's Chief Minister`, correct: false, misconceptionId: "C09-M10", value: "cm_appoints" },
        { key: "C", text: t`appointment by the President`, correct: true, value: "president_appoints" },
        { key: "D", text: t`election by the state's Legislative Assembly`, correct: false, misconceptionId: "C09-M1", value: "assembly_elects" },
      ],
      solution: {
        steps: [
          t`Article 155: the President appoints a state's Governor, by warrant under the President's hand and seal.`,
          t`A Governor is not elected, either by the state's MLAs or by an electoral college like the President's.`,
          t`The Chief Minister does not choose the Governor; the Governor appoints the Chief Minister.`,
        ],
      },
    },
    {
      id: "C09-Q2",
      source: { kind: "authored" },
      stem: t`Which one of the following statements about a state's Governor is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "tenure" } },
      options: [
        { key: "A", text: t`The Governor holds office during the pleasure of the President.`, correct: true, value: "presidents_pleasure" },
        { key: "B", text: t`The Legislative Assembly can remove the Governor by a resolution.`, correct: false, misconceptionId: "C09-M1", value: "assembly_removes" },
        { key: "C", text: t`The Governor can be removed only by impeachment, like the President.`, correct: false, misconceptionId: "C09-M2", value: "impeachment_only" },
        { key: "D", text: t`The Chief Minister can remove the Governor from office.`, correct: false, misconceptionId: "C09-M10", value: "cm_removes" },
      ],
      solution: {
        steps: [
          t`Article 156: the Governor holds office during the pleasure of the President.`,
          t`The Constitution provides no impeachment of a Governor.`,
          t`Neither the Legislative Assembly nor the Chief Minister can remove the Governor.`,
        ],
      },
    },
    {
      id: "C09-Q3",
      source: { kind: "pyqvault-practice", ref: "nda/government-structure-parliament-judiciary-and-constitutional-bodies/practice db94b1e9" },
      stem: t`Consider the following statements about bills under Article 200: (1) The Governor may return a Money Bill to the House for reconsideration. (2) The Governor must reserve for the President a bill that would endanger the position of the High Court. Which of the statements given above is/are correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "bills" } },
      options: [
        { key: "A", text: t`Neither 1 nor 2`, correct: false, misconceptionId: "C09-M4", value: "neither_true" },
        { key: "B", text: t`Both 1 and 2`, correct: false, misconceptionId: "C09-M6", value: "both_true" },
        { key: "C", text: t`1 only`, correct: false, misconceptionId: "C09-M7", value: "one_only" },
        { key: "D", text: t`2 only`, correct: true, value: "two_only" },
      ],
      solution: {
        steps: [
          t`Statement 1 is wrong: Article 200 lets the Governor return only a bill that is not a Money Bill.`,
          t`Statement 2 is correct: a bill that would endanger the High Court's position must be reserved for the President.`,
        ],
      },
    },
    {
      id: "C09-Q4",
      source: { kind: "authored" },
      stem: t`Which one of the following statements about a Governor's power of pardon under Article 161 is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "pardon" } },
      options: [
        { key: "A", text: t`A Governor may commute a death sentence for an offence against a state law.`, correct: true, value: "commute_death" },
        { key: "B", text: t`A Governor's pardon takes effect only once the Legislative Assembly approves it.`, correct: false, misconceptionId: "C09-M1", value: "assembly_approves" },
        { key: "C", text: t`Only the President may act on a death sentence; a Governor may not.`, correct: false, misconceptionId: "C09-M3", value: "president_only_death" },
        { key: "D", text: t`A Governor decides each pardon alone, without the ministers' advice.`, correct: false, misconceptionId: "C09-M4", value: "own_discretion" },
      ],
      solution: {
        steps: [
          t`Article 161 lets a Governor suspend, remit or commute a sentence; Article 72(3) shows this covers a death sentence.`,
          t`Article 72 gives the President power over every death sentence too, but does not take the Governor's away.`,
          t`The Governor acts on the ministers' advice, and no vote of the Assembly is needed.`,
        ],
      },
    },
    {
      id: "C09-Q5",
      source: { kind: "authored" },
      stem: t`Under Article 164, a state's Council of Ministers is collectively responsible to`,
      verify: { kind: "value", inputs: {  }, params: { q: "responsible" } },
      options: [
        { key: "A", text: t`the Governor`, correct: false, misconceptionId: "C09-M5", value: "to_governor" },
        { key: "B", text: t`both Houses of the state legislature`, correct: false, misconceptionId: "C09-M9", value: "to_both_houses" },
        { key: "C", text: t`the Legislative Assembly`, correct: true, value: "to_assembly" },
        { key: "D", text: t`the President`, correct: false, misconceptionId: "C09-M3", value: "to_president" },
      ],
      solution: {
        steps: [
          t`Article 164(2): the Council of Ministers is collectively responsible to the Legislative Assembly.`,
          t`Ministers hold office during the Governor's pleasure, but they answer as a body to the Assembly alone.`,
          t`They are not responsible to the Legislative Council or to the President.`,
        ],
      },
    },
    {
      id: "C09-Q6",
      source: { kind: "authored" },
      stem: t`A state has a Legislative Council as well as a Legislative Assembly. The Assembly passes an ordinary bill, and the Council rejects it. What happens next?`,
      verify: { kind: "value", inputs: {  }, params: { q: "council" } },
      options: [
        { key: "A", text: t`The bill fails, because both Houses must agree to every bill.`, correct: false, misconceptionId: "C09-M9", value: "bill_fails" },
        { key: "B", text: t`The Assembly can pass it again; the Council can only delay it.`, correct: true, value: "assembly_prevails" },
        { key: "C", text: t`The bill goes to the President, who decides between the Houses.`, correct: false, misconceptionId: "C09-M3", value: "president_decides" },
        { key: "D", text: t`The Governor calls a joint sitting, and a majority there decides.`, correct: false, misconceptionId: "C09-M8", value: "joint_sitting" },
      ],
      solution: {
        steps: [
          t`Article 197: the Assembly may pass the bill again and send it back to the Council.`,
          t`The Council can then hold it one month at most; after that it counts as passed by both Houses.`,
          t`A state has no joint sitting, and the President does not decide between the Houses.`,
        ],
      },
    },
  ],
};
