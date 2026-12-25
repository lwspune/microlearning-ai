import type { Concept } from "../../../types.ts";
import * as F from "../figures.ts";

const t = String.raw;

export const c06: Concept = {
  id: "C06",
  status: "approved",
  hook: {
    prompt: t`In June 1975 India was not at war, yet the President proclaimed a national emergency, and it lasted 21 months. On what ground was it proclaimed, and why could that ground not be used today?`,
    reveal: t`It was proclaimed on the ground of “internal disturbance”. After it ended in 1977, the 44th Amendment (1978) replaced that ground with “armed rebellion” and added safeguards, such as approval by both Houses within one month.`,
  },
  explanation: {
    intuition: [
      t`An **emergency** is a crisis in which the Constitution lets the Centre take wider powers for a time.`,
      t`India's federal system then works more like a **unitary** one, where power gathers at the Centre.`,
      t`The Constitution provides three kinds: a national emergency, President's rule in a state, and a financial emergency.`,
      t`The President proclaims each one, on the advice of the Union ministers, and Parliament must approve it in time.`,
      t`In a national emergency some Fundamental Rights can be suspended, but never Articles 20 and 21.`,
      t`The 1975 Emergency showed how these powers could be misused, so the 44th Amendment (1978) added safeguards.`,
    ],
    figure: F.emergencyIdea,
    formal: [
      {
        title: "Three emergencies in Part XVIII",
        figure: F.threeEmergencies,
        points: [
          t`Part XVIII of the Constitution, Articles 352 to 360, holds the emergency provisions.`,
          t`Article 352: a **national emergency**, when India's security is threatened by war, external aggression or armed rebellion.`,
          t`Article 356: **President's rule**, when a state's government cannot be carried on as the Constitution requires.`,
          t`Article 360: a **financial emergency**, when the financial stability or credit of India is threatened.`,
          t`The President proclaims each one, acting on the advice of the Union Council of Ministers.`,
          t`Each emergency is laid before Parliament, and it lapses unless both Houses approve it in time.`,
        ],
      },
      {
        title: "Proclaiming a national emergency",
        figure: F.proclaimNational,
        points: [
          t`Its grounds are war, external aggression or armed rebellion.`,
          t`The 44th Amendment (1978) put “armed rebellion” in place of the older ground, “internal disturbance”.`,
          t`The President may proclaim it before the danger strikes, if the danger is imminent.`,
          t`It may cover the whole of India or only a part of it.`,
          t`Since the 44th Amendment, the President may proclaim it only when the Union Cabinet's decision is sent in writing.`,
        ],
      },
      {
        title: "Approval by Parliament",
        figure: F.approvalNational,
        points: [
          t`Both Houses must approve the proclamation within one month, or it ceases to operate.`,
          t`Each House approves by a **special majority**: a majority of its total membership and two-thirds of those present and voting.`,
          t`If the Lok Sabha stands dissolved, the Rajya Sabha's approval keeps it alive until 30 days after the new Lok Sabha first sits.`,
          t`Once approved, it stays in force for six months.`,
          t`Each further six months needs a fresh approval by both Houses, by the same special majority.`,
          t`There is no upper limit: it can go on as long as Parliament keeps approving it.`,
        ],
      },
      {
        title: "Ending a national emergency",
        figure: F.endingNational,
        points: [
          t`The President may **revoke** it (cancel it) at any time; this needs no approval by Parliament.`,
          t`The President must revoke it if the Lok Sabha passes a resolution disapproving it.`,
          t`That resolution needs only a **simple majority**: a majority of the members present and voting.`,
          t`One-tenth of the Lok Sabha's members may give written notice asking for a special sitting to consider such a resolution.`,
          t`The special sitting must be held within 14 days of the notice.`,
        ],
      },
      {
        title: "Effects on the Union and states",
        figure: F.effectsUnionStates,
        points: [
          t`The state governments go on, but the Union may direct how they use their executive power (Article 353).`,
          t`Article 250: Parliament may make laws on State List subjects while the emergency is in force.`,
          t`Such laws lapse six months after the emergency ends.`,
          t`The President may change how revenues are shared between the Union and the states (Article 354).`,
          t`Parliament may extend the Lok Sabha's term by law, one year at a time (Article 83).`,
          t`That extension cannot run beyond six months after the emergency ends.`,
        ],
      },
      {
        title: "Effects on Fundamental Rights",
        figure: F.effectsRights,
        points: [
          t`Article 358: in an emergency on war or external aggression, Article 19 stops limiting the state's laws, so its freedoms are suspended.`,
          t`Since the 44th Amendment, Article 358 applies only when the ground is war or external aggression, not armed rebellion.`,
          t`Article 359: the President may, by order, suspend the right to move courts to enforce the rights the order names.`,
          t`Article 359 cannot touch Articles 20 and 21; the 44th Amendment added this exception.`,
          t`Article 20 protects people in respect of conviction for offences; Article 21 protects life and personal liberty.`,
        ],
      },
      {
        title: "1962, 1971 and 1975",
        figure: F.emergencies1962to1975,
        points: [
          t`October 1962: the first national emergency, on the ground of external aggression, in the war with China.`,
          t`December 1971: on the ground of external aggression, in the war with Pakistan.`,
          t`June 1975: on the ground of internal disturbance, while the 1971 emergency was still in force.`,
          t`1975 is the only time a national emergency was proclaimed on internal disturbance; that ground was removed in 1978.`,
          t`During the 1975 Emergency the press was censored and many opposition leaders were jailed without trial.`,
        ],
      },
      {
        title: "President's rule: Article 356",
        figure: F.presidentsRule,
        points: [
          t`The President acts on a report from the state's Governor, or otherwise: a report is not required.`,
          t`The President may take over the state government's work, and Parliament may make the state's laws.`,
          t`The President cannot take over the powers of the state's High Court.`,
          t`Both Houses must approve it within two months, by a simple majority.`,
          t`It then lasts six months at a time, with fresh approval, up to three years in all.`,
          t`The President may revoke it at any time, without Parliament's approval.`,
        ],
      },
      {
        title: "Limits on President's rule",
        figure: F.limitsPresidentsRule,
        points: [
          t`Past one year, it needs a national emergency in force in the whole of India, or in all or part of the state.`,
          t`The Election Commission must also certify that elections to the state's Assembly cannot yet be held.`,
          t`In S. R. Bommai v. Union of India (1994), the Supreme Court held that courts can review a proclamation under Article 356.`,
          t`A court may strike down an unlawful proclamation and restore the government it removed.`,
          t`Bommai also held that a ministry's majority should be tested on the floor of the Assembly.`,
          t`The Assembly may be suspended at once, but should not be dissolved before Parliament approves the proclamation.`,
        ],
      },
      {
        title: "Financial emergency: Article 360",
        figure: F.emergencyCompare,
        points: [
          t`Both Houses must approve it within two months, by a simple majority.`,
          t`Once approved, it stays in force until the President revokes it; it needs no renewal.`,
          t`The Union may direct a state to follow rules of sound money management, called **canons of financial propriety**.`,
          t`A state may be told to cut its employees' salaries and to reserve its money bills for the President's consideration.`,
          t`The President may order cuts in the salaries of Union employees, including judges of the Supreme Court and High Courts.`,
          t`No financial emergency has been proclaimed so far.`,
        ],
      },
    ],
    worked: {
      figure: F.presidentsRuleExtension,
      prompt: t`President's rule was proclaimed in a state and approved in time, and later extended once. Near the end of its first year the Centre wants to extend it again. What does the Constitution require?`,
      steps: [
        t`Under Article 356, an approved proclamation lasts six months at a time; each extension needs both Houses' approval.`,
        t`The next extension would take President's rule past one year, so two more conditions apply.`,
        t`A national emergency must be in force in the whole of India, or in all or part of the state.`,
        t`The Election Commission must certify that elections to the state's Assembly cannot yet be held.`,
        t`Even with both conditions met, President's rule cannot last beyond three years.`,
      ],
      answer: t`Approval by both Houses, plus a national emergency in force and the Election Commission's certificate; and never beyond three years in all.`,
    },
    visualSpec: t`A timeline from the day of proclamation: dragging along it shows each deadline for the three emergencies, from approval to renewals to the three-year cap on President's rule.`,
  },
  misconceptions: [
    {
      id: "C06-M1",
      mistake: "Mixes a national emergency (Article 352) with President's rule (Article 356): thinks a national emergency removes state governments, or that a state's breakdown is a ground for it.",
      remediation: "A national emergency under Article 352 is for war, external aggression or armed rebellion, and state governments go on under the Union's direction. Taking over a state's government is President's rule, under Article 356.",
      fallback: { kind: "concept", id: "C05" },
    },
    {
      id: "C06-M2",
      mistake: "Gives the financial emergency's powers or ground to the other emergencies: salary cuts for judges, or a financial threat as a ground for Article 352.",
      remediation: "A threat to India's financial stability or credit is the ground for a financial emergency, under Article 360. Only in a financial emergency may the President order cuts in judges' salaries.",
      fallback: { kind: "none" },
    },
    {
      id: "C06-M3",
      mistake: "Uses the rules from before the 44th Amendment (1978): internal disturbance as a ground, two months to approve, no renewal once approved, and Articles 19 to 21 open to suspension in any national emergency.",
      remediation: "The 44th Amendment (1978) put armed rebellion in place of internal disturbance, cut the time for approval to one month, and required a fresh approval every six months. It also limited Article 358 to war and external aggression, and saved Articles 20 and 21 from suspension.",
      fallback: { kind: "none" },
    },
    {
      id: "C06-M4",
      mistake: "Mixes the one month Parliament has to approve a national emergency with the six months it then lasts.",
      remediation: "Both Houses must approve a national emergency within one month. Once approved, it lasts six months at a time.",
      fallback: { kind: "none" },
    },
    {
      id: "C06-M5",
      mistake: "Thinks Parliament has no say over a national emergency: the President's proclamation stands until the President ends it.",
      remediation: "Both Houses must approve a national emergency within one month, or it ceases to operate. The President must also revoke it if the Lok Sabha passes a resolution disapproving it.",
      fallback: { kind: "none" },
    },
    {
      id: "C06-M6",
      mistake: "Swaps the time rules of a national emergency and President's rule: a three-year cap for the first, one month to approve the second.",
      remediation: "A national emergency must be approved within one month and has no upper limit. President's rule must be approved within two months and can last at most three years.",
      fallback: { kind: "none" },
    },
    {
      id: "C06-M7",
      mistake: "Thinks six months is the longest a national emergency can last.",
      remediation: "Six months is one period. Parliament can approve the emergency again every six months, with no upper limit.",
      fallback: { kind: "none" },
    },
    {
      id: "C06-M8",
      mistake: "Thinks Article 358 suspends Article 19 in every national emergency, whatever its ground.",
      remediation: "Since the 44th Amendment (1978), Article 358 suspends Article 19 only when the emergency is on the ground of war or external aggression, not armed rebellion.",
      fallback: { kind: "none" },
    },
    {
      id: "C06-M9",
      mistake: "Thinks the President can suspend the enforcement of any Fundamental Right in an emergency, even Articles 20 and 21.",
      remediation: "Under Article 359 the President may suspend the right to move courts to enforce other rights, but not Articles 20 and 21.",
      fallback: { kind: "none" },
    },
    {
      id: "C06-M10",
      mistake: "Thinks a proclamation of President's rule rests on the President's satisfaction alone, so no court can examine it.",
      remediation: "In S. R. Bommai (1994) the Supreme Court held that courts can review a proclamation under Article 356, and strike down an unlawful one.",
      fallback: { kind: "none" },
    },
  ],
  items: [
    {
      id: "C06-Q1",
      source: { kind: "authored" },
      stem: t`Which one of the following is an effect of a national emergency proclaimed under Article 352?`,
      verify: { kind: "value", inputs: {  }, params: { q: "effects" } },
      options: [
        { key: "A", text: t`The state governments stand dismissed, and the President runs the states.`, correct: false, misconceptionId: "C06-M1", value: "states_dismissed" },
        { key: "B", text: t`The President may order a cut in the salaries of Supreme Court judges.`, correct: false, misconceptionId: "C06-M2", value: "sc_pay_cut" },
        { key: "C", text: t`Article 19 is suspended automatically, whatever the ground of the emergency.`, correct: false, misconceptionId: "C06-M8", value: "art19_any_ground" },
        { key: "D", text: t`Parliament may make laws on State List subjects, for the whole or any part of India.`, correct: true, value: "state_list_laws" },
      ],
      solution: {
        steps: [
          t`Article 250: while a national emergency is in force, Parliament may make laws on State List subjects.`,
          t`The state governments go on, under the Union's direction; taking them over is President's rule (Article 356).`,
          t`Judges' salaries may be cut only in a financial emergency, and Article 19 is suspended only on war or external aggression.`,
        ],
      },
    },
    {
      id: "C06-Q2",
      source: { kind: "pyqvault-practice", ref: "nda/indian-constitution-making-foundation-and-amendments/practice 6810d680" },
      stem: t`Once a national emergency is proclaimed, and the Lok Sabha is not dissolved, which one of the following does the Constitution require?`,
      verify: { kind: "value", inputs: {  }, params: { q: "approval" } },
      options: [
        { key: "A", text: t`Both Houses must approve it within one month, or it ceases to operate.`, correct: true, value: "one_month" },
        { key: "B", text: t`Both Houses must approve it within two months, or it ceases to operate.`, correct: false, misconceptionId: "C06-M3", value: "two_months" },
        { key: "C", text: t`Both Houses must approve it within six months, or it ceases to operate.`, correct: false, misconceptionId: "C06-M4", value: "six_months" },
        { key: "D", text: t`No approval by Parliament: it lasts until the President revokes it.`, correct: false, misconceptionId: "C06-M5", value: "no_say" },
      ],
      solution: {
        steps: [
          t`A proclamation under Article 352 is laid before both Houses of Parliament.`,
          t`It ceases to operate unless both Houses approve it within one month, each by a special majority.`,
          t`Two months was the limit before the 44th Amendment (1978); it is still the limit for Articles 356 and 360.`,
        ],
      },
    },
    {
      id: "C06-Q3",
      source: { kind: "pyqvault-practice", ref: "nda/indian-constitution-making-foundation-and-amendments/practice 1c018464" },
      stem: t`Both Houses of Parliament have approved a proclamation of national emergency in time. How long can it then stay in force?`,
      verify: { kind: "value", inputs: {  }, params: { q: "duration" } },
      options: [
        { key: "A", text: t`Six months at a time, for as long as Parliament keeps approving it again`, correct: true, value: "renew_no_limit" },
        { key: "B", text: t`Until the President revokes it, with no further approval by Parliament`, correct: false, misconceptionId: "C06-M3", value: "until_revoked" },
        { key: "C", text: t`Six months at a time, but not beyond three years in all`, correct: false, misconceptionId: "C06-M6", value: "three_year_cap" },
        { key: "D", text: t`Six months at most, after which it cannot be extended`, correct: false, misconceptionId: "C06-M7", value: "six_month_cap" },
      ],
      solution: {
        steps: [
          t`An approved national emergency stays in force for six months.`,
          t`Each further six months needs a fresh approval by both Houses, and there is no upper limit.`,
          t`The three-year cap belongs to President's rule, under Article 356.`,
        ],
      },
    },
    {
      id: "C06-Q4",
      source: { kind: "authored" },
      stem: t`Which one of the following statements about President's rule in a state, under Article 356, is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "pres_rule" } },
      options: [
        { key: "A", text: t`No court can examine it, since it rests on the President's satisfaction.`, correct: false, misconceptionId: "C06-M10", value: "beyond_courts" },
        { key: "B", text: t`The President may proclaim it even without a report from the state's Governor.`, correct: true, value: "no_report_needed" },
        { key: "C", text: t`The President may order a cut in the salaries of the state's High Court judges.`, correct: false, misconceptionId: "C06-M2", value: "hc_pay_cut" },
        { key: "D", text: t`Parliament must approve it within one month, as for a national emergency.`, correct: false, misconceptionId: "C06-M6", value: "approve_one_month" },
      ],
      solution: {
        steps: [
          t`Article 356 lets the President act on a report from the Governor, or otherwise: a report is not required.`,
          t`Parliament must approve it within two months, and courts can review it (S. R. Bommai, 1994).`,
          t`Judges' salaries may be cut only in a financial emergency, under Article 360.`,
        ],
      },
    },
    {
      id: "C06-Q5",
      source: { kind: "authored" },
      stem: t`Consider the following statements about a national emergency: (1) When it is proclaimed on the ground of armed rebellion, Article 19 is suspended automatically. (2) While it lasts, the President cannot suspend the enforcement of Articles 20 and 21. Which of the statements given above is/are correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "rights" } },
      options: [
        { key: "A", text: t`2 only`, correct: true, value: "two_only" },
        { key: "B", text: t`1 only`, correct: false, misconceptionId: "C06-M3", value: "one_only" },
        { key: "C", text: t`Both 1 and 2`, correct: false, misconceptionId: "C06-M8", value: "both_true" },
        { key: "D", text: t`Neither 1 nor 2`, correct: false, misconceptionId: "C06-M9", value: "neither_true" },
      ],
      solution: {
        steps: [
          t`Statement 1 is wrong: since the 44th Amendment, Article 358 suspends Article 19 only on war or external aggression.`,
          t`Statement 2 is correct: Article 359 lets the President suspend the enforcement of rights, except Articles 20 and 21.`,
          t`So only statement 2 is correct.`,
        ],
      },
    },
    {
      id: "C06-Q6",
      source: { kind: "pyqvault-practice", ref: "nda/indian-constitution-making-foundation-and-amendments/2018 Sep 9cdb077d" },
      stem: t`Under Article 352 as it reads now, a national emergency may be proclaimed on which one of the following grounds?`,
      verify: { kind: "value", inputs: {  }, params: { q: "grounds" } },
      options: [
        { key: "A", text: t`A threat to the financial stability or credit of India`, correct: false, misconceptionId: "C06-M2", value: "financial_threat" },
        { key: "B", text: t`Internal disturbance`, correct: false, misconceptionId: "C06-M3", value: "internal_disturbance" },
        { key: "C", text: t`Armed rebellion`, correct: true, value: "armed_rebellion" },
        { key: "D", text: t`Failure of the constitutional machinery in a state`, correct: false, misconceptionId: "C06-M1", value: "state_breakdown" },
      ],
      solution: {
        steps: [
          t`Article 352 now names war, external aggression and armed rebellion as its grounds.`,
          t`The 44th Amendment (1978) put armed rebellion in place of internal disturbance.`,
          t`The three emergencies and their grounds: $$\begin{array}{l|l} \text{Article} & \text{Ground} \\ \hline 352 & \text{war, aggression, rebellion} \\ 356 & \text{state machinery fails} \\ 360 & \text{financial threat} \end{array}$$`,
        ],
      },
    },
  ],
};
