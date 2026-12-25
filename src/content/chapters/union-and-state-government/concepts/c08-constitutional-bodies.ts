import type { Concept } from "../../../types.ts";
import * as F from "../figures.ts";

const t = String.raw;

export const c08: Concept = {
  id: "C08",
  status: "approved",
  hook: {
    prompt: t`The Lokpal and the CAG both guard against the misuse of public money. Parliament could close the Lokpal by repealing one Act. Closing the CAG's office would need a constitutional amendment. Why the difference?`,
    reveal: t`The CAG's office is created by the Constitution itself, in Article 148. The Lokpal was set up by an ordinary law, the Lokpal and Lokayuktas Act 2013. What an Act made, another Act can end; what the Constitution made, only an amendment can.`,
  },
  explanation: {
    intuition: [
      t`A **constitutional body** is one that the Constitution itself sets up, in its own Articles.`,
      t`A **statutory body** is set up by a **statute**: an Act passed by Parliament.`,
      t`An **executive body** is set up by a government decision, such as a **resolution** (a recorded decision) of the Union Cabinet.`,
      t`The CAG, the UPSC and the Attorney General come from the Constitution; the NHRC, the CVC and the Lokpal from Acts.`,
      t`NITI Aayog is neither: a Union Cabinet resolution set it up in 2015.`,
      t`Only a constitutional amendment can abolish a constitutional body; Parliament can end a statutory one by repealing its Act.`,
    ],
    figure: F.bodyKinds,
    formal: [
      {
        title: "Three kinds of bodies",
        points: [
          t`Constitutional bodies include the Election Commission (Article 324), the Finance Commission (Article 280) and the UPSC (Article 315).`,
          t`The Comptroller and Auditor General (Article 148) and the Attorney General (Article 76) are constitutional offices.`,
          t`The National Commissions for Scheduled Castes, Scheduled Tribes and Backward Classes are constitutional too: Articles 338, 338A and 338B.`,
          t`Statutory bodies include the National Human Rights Commission, the Central Vigilance Commission, the Lokpal and the National Commission for Women.`,
          t`NITI Aayog is an executive body: it rests on a Cabinet resolution, not on any Article or Act.`,
        ],
      },
      {
        title: "The CAG: Article 148",
        points: [
          t`The **Comptroller and Auditor General (CAG)** **audits** public accounts: checks how governments raised and spent public money.`,
          t`The President appoints the CAG, by a warrant under the President's hand and seal.`,
          t`The CAG is removed only as a Supreme Court judge is: by the President, after both Houses pass an address by special majority.`,
          t`By a 1971 Act of Parliament, the CAG serves six years or until age 65, whichever comes first.`,
          t`After leaving office, the CAG cannot hold any further office under the Government of India or of any state.`,
          t`The CAG's office costs, salary included, are **charged** on the Consolidated Fund of India: paid without a vote of Parliament.`,
        ],
      },
      {
        title: "Audit reports: Article 151",
        figure: F.cagReports,
        points: [
          t`The CAG audits the accounts of the Union and of the states.`,
          t`Reports on the Union's accounts go to the President, who has them laid before each House of Parliament.`,
          t`Reports on a state's accounts go to its Governor, who has them laid before the state legislature.`,
          t`So the CAG reports to the President or a Governor, not to the Prime Minister or a Chief Minister.`,
          t`Because it watches over how public money is spent, the CAG is called the **guardian of the public purse**.`,
        ],
      },
      {
        title: "The Attorney General: Article 76",
        points: [
          t`The **Attorney General** is the Government of India's chief law officer, appointed by the President.`,
          t`The person must be qualified to be appointed a judge of the Supreme Court.`,
          t`The Attorney General holds office during the **pleasure** of the President: the Constitution fixes no term.`,
          t`The duty is to advise the Government of India on the legal matters the President refers or assigns.`,
          t`The Attorney General has the right to be heard in every court in India.`,
          t`The Attorney General is not a minister and is not a member of the Union Cabinet.`,
        ],
      },
      {
        title: "Law officers in the legislature",
        figure: F.lawOfficers,
        points: [
          t`Article 88: the Attorney General may speak and take part in either House, a joint sitting, and any committee of Parliament it is named to.`,
          t`But the Attorney General is not a member of either House, and has no vote there.`,
          t`Each state has an **Advocate General** (Article 165), the state government's chief law officer.`,
          t`The Governor appoints the Advocate General, who must be qualified to be a High Court judge.`,
          t`The Advocate General holds office during the pleasure of the Governor.`,
        ],
      },
      {
        title: "Public Service Commissions",
        figure: F.pscCompare,
        points: [
          t`A **Public Service Commission** holds exams and selects people for government jobs (Articles 315 to 323).`,
          t`Article 315 provides for the **Union Public Service Commission (UPSC)** and a commission for each state; states may share one.`,
          t`The President appoints the UPSC's Chairman and members; the Governor appoints a state commission's (Article 316).`,
          t`A member serves six years, or until 65 in the UPSC and 62 in a state commission, whichever is sooner.`,
          t`Only the President can remove a member, even of a state commission; for misbehaviour, only after a Supreme Court inquiry (Article 317).`,
          t`The commission is consulted on recruitment, but its advice does not bind the government, and the appointment is the government's.`,
        ],
      },
      {
        title: "National Commissions in the Constitution",
        figure: F.nationalCommissions,
        points: [
          t`The **National Commission for Scheduled Castes** works under Article 338.`,
          t`The 89th Amendment (2003) gave Scheduled Tribes their own commission, under Article 338A.`,
          t`The 102nd Amendment (2018) made the National Commission for Backward Classes constitutional, under Article 338B.`,
          t`Before 2018 that commission was a statutory body, set up by an Act of 1993.`,
          t`The President appoints the members of each of these three commissions.`,
          t`The National Commission for Women is different: it is statutory, set up by an Act of 1990.`,
        ],
      },
      {
        title: "Statutory bodies",
        figure: F.statutoryBodies,
        points: [
          t`The **National Human Rights Commission (NHRC)** was set up under the Protection of Human Rights Act 1993.`,
          t`Its chairperson must have been Chief Justice of India or, since a 2019 amendment, a Supreme Court judge.`,
          t`The President appoints the chairperson, on the recommendation of a committee chaired by the Prime Minister.`,
          t`The **Central Vigilance Commission (CVC)**, which guards against corruption, began in 1964 by a government resolution.`,
          t`An ordinance gave it statutory status in 1998; the Central Vigilance Commission Act 2003 now governs the CVC.`,
          t`The **Lokpal**, under the Lokpal and Lokayuktas Act 2013, looks into corruption complaints against public servants.`,
        ],
      },
      {
        title: "An executive body: NITI Aayog",
        figure: F.nitiAayog,
        points: [
          t`**NITI Aayog** is the government's policy think tank, set up on 1 January 2015 by a Union Cabinet resolution.`,
          t`It replaced the Planning Commission, which a Cabinet resolution had set up in 1950.`,
          t`The Prime Minister is its **ex officio** Chairperson: holds the post because of being Prime Minister.`,
        ],
      },
    ],
    worked: {
      prompt: t`The CAG finishes auditing a state government's accounts for a year. To whom does the CAG send the report, and how does it reach the people's representatives?`,
      steps: [
        t`Article 151 sends reports on a state's accounts to the Governor of that state.`,
        t`The Governor has the report laid before the state legislature.`,
        t`There the members can question how the money was spent.`,
        t`A report on the Union's accounts would go to the President instead, and then before each House of Parliament.`,
      ],
      answer: t`To the state's Governor, who has it laid before the state legislature.`,
    },
    visualSpec: t`A three-column sorter: drag each body (CAG, UPSC, NHRC, CVC, Lokpal, NITI Aayog) into 'the Constitution', 'an Act' or 'a Cabinet resolution', and see the Article or Act behind it.`,
  },
  misconceptions: [
    {
      id: "C08-M1",
      mistake: "Thinks whoever appoints an officer can remove them at will: the President for the CAG and UPSC members, the Governor for a state commission's members.",
      remediation: "Appointing an officer does not give the power to remove them at will. The CAG goes only as a Supreme Court judge does; a Public Service Commission member, only by the President's order on grounds the Constitution lists.",
      fallback: { kind: "none" },
    },
    {
      id: "C08-M2",
      mistake: "Thinks these officers answer to the head of government (the Prime Minister or a Chief Minister) rather than to the President or Governor.",
      remediation: "The President, not the Prime Minister, appoints the CAG and the Attorney General and receives the CAG's Union reports. Only the President can remove a Public Service Commission member, never a Chief Minister.",
      fallback: { kind: "none" },
    },
    {
      id: "C08-M3",
      mistake: "Thinks every constitutional office-holder can be removed only through Parliament, as a Supreme Court judge is.",
      remediation: "Only some officers, such as the CAG, are removed as judges are. The Attorney General serves at the President's pleasure, and a Public Service Commission member is removed by the President's order, after a Supreme Court inquiry if the charge is misbehaviour.",
      fallback: { kind: "none" },
    },
    {
      id: "C08-M4",
      mistake: "Thinks the Attorney General is a member of the Union Cabinet, as the government's top lawyer.",
      remediation: "The Attorney General is a law officer, not a minister, so is not in the Cabinet. The Attorney General may speak in Parliament under Article 88 but has no vote.",
      fallback: { kind: "none" },
    },
    {
      id: "C08-M5",
      mistake: "Thinks NITI Aayog was set up by law (an Act or an amendment), because it replaced the Planning Commission and the Prime Minister chairs it.",
      remediation: "NITI Aayog was set up in 2015 by a resolution of the Union Cabinet, as the Planning Commission was in 1950. It is neither a constitutional nor a statutory body.",
      fallback: { kind: "none" },
    },
    {
      id: "C08-M6",
      mistake: "Thinks the Central Vigilance Commission still rests only on the government resolution of 1964.",
      remediation: "The CVC began in 1964 by a government resolution, but the Central Vigilance Commission Act 2003 now governs it, so it is a statutory body.",
      fallback: { kind: "none" },
    },
    {
      id: "C08-M7",
      mistake: "Thinks the National Commission for Backward Classes is still a statutory body, as it was under the 1993 Act.",
      remediation: "The 102nd Amendment (2018) made the National Commission for Backward Classes a constitutional body, under Article 338B.",
      fallback: { kind: "none" },
    },
    {
      id: "C08-M8",
      mistake: "Thinks the CAG's office was created by the 1971 Act that fixes the CAG's term and duties.",
      remediation: "The CAG's office is created by Article 148 of the Constitution. The 1971 Act only fills in details such as the term and the duties.",
      fallback: { kind: "none" },
    },
    {
      id: "C08-M9",
      mistake: "Swaps NITI Aayog and the CVC: thinks the newer NITI Aayog came by an Act, while the CVC still rests on a government order.",
      remediation: "It is the other way round. NITI Aayog rests on a 2015 Cabinet resolution; the CVC, begun by a 1964 resolution, now works under its 2003 Act.",
      fallback: { kind: "none" },
    },
    {
      id: "C08-M10",
      mistake: "Thinks the UPSC itself appoints the candidates it selects.",
      remediation: "The UPSC holds the exams, recommends candidates and advises on recruitment. The appointment is made by the government, in the President's name.",
      fallback: { kind: "none" },
    },
  ],
  items: [
    {
      id: "C08-Q1",
      source: { kind: "pyqvault-practice", ref: "nda/government-structure-parliament-judiciary-and-constitutional-bodies/2026 Sep 3622debd" },
      stem: t`Which one of the following is a statutory body: one set up by an Act of Parliament, not by the Constitution?`,
      verify: { kind: "value", inputs: {  }, params: { q: "statutory" } },
      options: [
        { key: "A", text: t`The National Human Rights Commission`, correct: true, value: "nhrc" },
        { key: "B", text: t`NITI Aayog`, correct: false, misconceptionId: "C08-M5", value: "niti_aayog" },
        { key: "C", text: t`The National Commission for Backward Classes`, correct: false, misconceptionId: "C08-M7", value: "ncbc" },
        { key: "D", text: t`The Comptroller and Auditor General`, correct: false, misconceptionId: "C08-M8", value: "cag" },
      ],
      solution: {
        steps: [
          t`The NHRC was set up under the Protection of Human Rights Act 1993, so it is statutory.`,
          t`The CAG (Article 148) and, since 2018, the National Commission for Backward Classes (Article 338B) are constitutional; NITI Aayog rests on a Cabinet resolution.`,
          t`$$\begin{array}{l|l} \text{Body} & \text{Set up by} \\ \hline \text{CAG, UPSC} & \text{the Constitution} \\ \text{NHRC, CVC, Lokpal} & \text{an Act of Parliament} \\ \text{NITI Aayog} & \text{a Cabinet resolution} \end{array}$$`,
        ],
      },
    },
    {
      id: "C08-Q2",
      source: { kind: "pyqvault-practice", ref: "nda/government-structure-parliament-judiciary-and-constitutional-bodies/2018 Apr f040cb73" },
      stem: t`Which one of the following statements about the Comptroller and Auditor General (CAG) of India is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "cag" } },
      options: [
        { key: "A", text: t`The CAG holds office during the pleasure of the President.`, correct: false, misconceptionId: "C08-M1", value: "at_pleasure" },
        { key: "B", text: t`The CAG submits the audit reports on the Union's accounts to the Prime Minister.`, correct: false, misconceptionId: "C08-M2", value: "reports_to_pm" },
        { key: "C", text: t`The CAG holds an office created by an Act of Parliament in 1971.`, correct: false, misconceptionId: "C08-M8", value: "act_1971" },
        { key: "D", text: t`The CAG is removed from office in the same way as a judge of the Supreme Court.`, correct: true, value: "removed_like_judge" },
      ],
      solution: {
        steps: [
          t`Article 148: the President appoints the CAG, who is removed only in the way a Supreme Court judge is.`,
          t`So the CAG does not serve at the President's pleasure.`,
          t`The office comes from Article 148 itself; the 1971 Act only sets the term and duties. Union audit reports go to the President.`,
        ],
      },
    },
    {
      id: "C08-Q3",
      source: { kind: "pyqvault-practice", ref: "nda/government-structure-parliament-judiciary-and-constitutional-bodies/2023 Sep 4c82c02b" },
      stem: t`Which one of the following statements about the Attorney General of India is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "ag" } },
      options: [
        { key: "A", text: t`The Attorney General is appointed by the Prime Minister.`, correct: false, misconceptionId: "C08-M2", value: "pm_appoints" },
        { key: "B", text: t`The Attorney General can be removed only in the way a Supreme Court judge is.`, correct: false, misconceptionId: "C08-M3", value: "removed_like_judge" },
        { key: "C", text: t`The Attorney General is a member of the Union Cabinet.`, correct: false, misconceptionId: "C08-M4", value: "cabinet_member" },
        { key: "D", text: t`The Attorney General holds office during the pleasure of the President.`, correct: true, value: "pleasure_of_president" },
      ],
      solution: {
        steps: [
          t`Article 76: the President appoints the Attorney General, who holds office during the President's pleasure.`,
          t`There is no fixed term and no judge-like removal.`,
          t`The Attorney General is a law officer, not a minister, so is not in the Union Cabinet.`,
        ],
      },
    },
    {
      id: "C08-Q4",
      source: { kind: "authored" },
      stem: t`Which one of the following statements about the Union Public Service Commission (UPSC) is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "upsc" } },
      options: [
        { key: "A", text: t`Its members can be removed only by Parliament, as judges are.`, correct: false, misconceptionId: "C08-M3", value: "removed_by_parliament" },
        { key: "B", text: t`It appoints the candidates it selects to government posts.`, correct: false, misconceptionId: "C08-M10", value: "upsc_appoints" },
        { key: "C", text: t`It is consulted on how the Union's civil servants are recruited.`, correct: true, value: "consulted_recruitment" },
        { key: "D", text: t`Its members hold office during the pleasure of the President.`, correct: false, misconceptionId: "C08-M1", value: "members_at_pleasure" },
      ],
      solution: {
        steps: [
          t`Article 320: the UPSC holds exams and is consulted on the methods of recruitment to the Union's civil services.`,
          t`It only recommends; the government makes the appointment.`,
          t`Its members are removed by the President's order, for misbehaviour only after a Supreme Court inquiry: not at pleasure, and not by Parliament.`,
        ],
      },
    },
    {
      id: "C08-Q5",
      source: { kind: "authored" },
      stem: t`The Governor of a state appoints the members of that state's Public Service Commission. Who can remove such a member from office?`,
      verify: { kind: "value", inputs: {  }, params: { q: "spsc_removal" } },
      options: [
        { key: "A", text: t`Parliament, by an address of both Houses`, correct: false, misconceptionId: "C08-M3", value: "parliament" },
        { key: "B", text: t`The President`, correct: true, value: "president" },
        { key: "C", text: t`The Governor of the state`, correct: false, misconceptionId: "C08-M1", value: "governor" },
        { key: "D", text: t`The Chief Minister of the state`, correct: false, misconceptionId: "C08-M2", value: "chief_minister" },
      ],
      solution: {
        steps: [
          t`Article 317: a member of any Public Service Commission can be removed only by order of the President.`,
          t`For misbehaviour, the President removes the member only after a Supreme Court inquiry.`,
          t`The Governor appoints a state commission's members and may suspend one during the inquiry, but cannot remove them.`,
        ],
      },
    },
    {
      id: "C08-Q6",
      source: { kind: "pyqvault-practice", ref: "nda/government-structure-parliament-judiciary-and-constitutional-bodies/practice b74b03e5" },
      stem: t`Consider the following statements: (1) NITI Aayog was set up by an Act of Parliament in 2015. (2) The Central Vigilance Commission now works under an Act of Parliament passed in 2003. Which of the statements given above is/are correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "niti_cvc" } },
      options: [
        { key: "A", text: t`Neither 1 nor 2`, correct: false, misconceptionId: "C08-M6", value: "neither_true" },
        { key: "B", text: t`1 only`, correct: false, misconceptionId: "C08-M9", value: "one_only" },
        { key: "C", text: t`2 only`, correct: true, value: "two_only" },
        { key: "D", text: t`Both 1 and 2`, correct: false, misconceptionId: "C08-M5", value: "both_true" },
      ],
      solution: {
        steps: [
          t`Statement 1 is wrong: NITI Aayog was set up in 2015 by a resolution of the Union Cabinet, not by an Act.`,
          t`Statement 2 is correct: the CVC, begun by a 1964 resolution, now works under the Central Vigilance Commission Act 2003.`,
        ],
      },
    },
  ],
};
