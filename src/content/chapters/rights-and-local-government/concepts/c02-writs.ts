import type { Concept } from "../../../types.ts";
import * as F from "../figures.ts";

const t = String.raw;

export const c02: Concept = {
  id: "C02",
  status: "approved",
  hook: {
    prompt: t`'Habeas corpus' is Latin for 'you may have the body'. Why would a court ask for somebody's body?`,
    reveal: t`To see a person who is being held. The court orders whoever holds him to bring him before it, and frees him if the detention is unlawful. It is one of five writs.`,
  },
  explanation: {
    intuition: [
      t`A **writ** is a formal written order of a court, which the person or authority it names must obey.`,
      t`A right is worth little without a way to enforce it; writs are that way.`,
      t`Under Article 32, a person can go straight to the Supreme Court when a Fundamental Right is violated.`,
      t`Under Article 226, a person can go to a High Court, for a Fundamental Right or for another legal right.`,
      t`Both courts can issue five writs: habeas corpus, mandamus, prohibition, certiorari and quo warranto.`,
      t`Each writ answers a different wrong: a detention, a duty not done, a court overstepping, or an office wrongly held.`,
    ],
    figure: F.writsIdea,
    formal: [
      {
        title: "Article 32 and Article 226",
        figure: F.art32vs226,
        points: [
          t`A **legal right** here means one given by an ordinary law, not by Part III.`,
          t`Article 32 is in Part III, so the right to move the Supreme Court is itself a Fundamental Right.`,
          t`Under Article 32, the Supreme Court issues writs only to enforce Fundamental Rights.`,
          t`Article 226 lets a High Court issue writs for Fundamental Rights and for any other purpose, such as legal rights.`,
          t`So Article 226 is wider in scope, though Article 226 is not itself a Fundamental Right.`,
          t`In a national emergency, the President may suspend the right to move courts for Fundamental Rights (Article 359), except Articles 20 and 21.`,
        ],
      },
      {
        title: "Habeas corpus and mandamus",
        figure: F.habeasMandamus,
        points: [
          t`**Habeas corpus**, 'you may have the body': the court orders whoever holds a person to produce him before it.`,
          t`If the detention is unlawful, the court sets the person free.`,
          t`Habeas corpus can be issued against the State and against private persons.`,
          t`**Mandamus**, 'we command': the court orders a public official or public body to do a duty the law puts on it.`,
          t`Mandamus cannot be issued against a private person or body (unless it does a public duty), or to enforce a contract.`,
          t`Nor can mandamus be issued against the President or a Governor.`,
        ],
      },
      {
        title: "Prohibition and certiorari",
        figure: F.prohibitionCertiorari,
        points: [
          t`A court's **jurisdiction** is its legal power to hear a kind of case.`,
          t`A **tribunal** is a body set up by law to decide certain disputes, much like a court.`,
          t`Both writs go from a higher court to a lower court or tribunal that acts beyond its jurisdiction.`,
          t`**Prohibition**, 'to forbid': it stops the lower court while the case is still pending.`,
          t`**Certiorari**, 'to be certified': it can call up a pending case, or quash an order the lower court has already passed.`,
          t`So prohibition only prevents; certiorari can prevent and can also cure a wrong already done.`,
        ],
      },
      {
        title: "Quo warranto",
        figure: F.quoWarranto,
        points: [
          t`**Quo warranto**, 'by what authority': the court asks a person holding a public office by what right he holds it.`,
          t`If he has no lawful claim, the court can declare that he is not entitled to the office.`,
          t`It applies to a public office created by the Constitution or by a law, not to a private office.`,
          t`Any interested person may seek it, not only the person wronged.`,
        ],
      },
      {
        title: "Which writ fits",
        figure: F.whichWrit,
        points: [
          t`A person is unlawfully detained, by the State or by anyone else: habeas corpus.`,
          t`A public authority will not do its legal duty: mandamus.`,
          t`A lower court or tribunal is hearing a case beyond its power: prohibition.`,
          t`It has already passed an order beyond its power: certiorari.`,
          t`Someone holds a public office without a lawful claim: quo warranto.`,
        ],
      },
    ],
    worked: {
      figure: F.writWorked,
      prompt: t`Which writ fits each case? (a) A moneylender keeps a debtor locked in his godown. (b) The transport office refuses a licence that the law says it must give a qualified driver. (c) A tribunal begins hearing a dispute the law gives to another body; the hearing is still going on.`,
      steps: [
        t`(a) A person is held, here by a private person: habeas corpus, which lies against private persons too.`,
        t`(b) A public authority will not do its legal duty: mandamus.`,
        t`(c) A tribunal is acting beyond its jurisdiction while the case is pending: the higher court stops it by prohibition.`,
      ],
      answer: t`(a) habeas corpus, (b) mandamus, (c) prohibition`,
    },
    visualSpec: t`A sorting board: drag each wrong (a detention, a duty not done, a court overstepping, an office wrongly held) onto the writ that remedies it.`,
  },
  misconceptions: [
    {
      id: "C02-M1",
      mistake: "Takes 'prohibition' to mean the ban on intoxicating drinks, a Directive Principle (Article 47), not a writ.",
      remediation: "Prohibition is also a writ: a higher court's order forbidding a lower court or tribunal to exceed its jurisdiction.",
      fallback: { kind: "none" },
    },
    {
      id: "C02-M2",
      mistake: "Thinks setting aside a lower court's order is always an appeal, so does not see certiorari as a writ.",
      remediation: "Certiorari is a writ under Articles 32 and 226: a higher court quashes an order a lower court or tribunal passed beyond its jurisdiction.",
      fallback: { kind: "none" },
    },
    {
      id: "C02-M3",
      mistake: "Thinks habeas corpus is a right of its own, not a court order.",
      remediation: "Habeas corpus is a writ: an order to produce a detained person. It protects personal liberty; it is not a separate right.",
      fallback: { kind: "none" },
    },
    {
      id: "C02-M4",
      mistake: "Mixes up mandamus and quo warranto, because both are aimed at public officials.",
      remediation: "Mandamus orders an official to do his duty. Quo warranto asks an office holder by what authority he holds the office.",
      fallback: { kind: "none" },
    },
    {
      id: "C02-M5",
      mistake: "Thinks prohibition forbids a person to hold an office he has no right to.",
      remediation: "Prohibition goes only to a lower court or tribunal. Challenging a person's right to a public office is quo warranto.",
      fallback: { kind: "none" },
    },
    {
      id: "C02-M6",
      mistake: "Takes habeas corpus, 'you may have the body', as an order to bring anyone to court to answer for himself.",
      remediation: "Habeas corpus is for a detained person: whoever holds him must produce him. A claim to an office is tested by quo warranto.",
      fallback: { kind: "none" },
    },
    {
      id: "C02-M7",
      mistake: "Thinks Article 32 covers any legal right, because the Supreme Court is the highest court.",
      remediation: "Article 32 is only for Fundamental Rights. A High Court, under Article 226, can issue writs for other legal rights too.",
      fallback: { kind: "concept", id: "C01" },
    },
    {
      id: "C02-M8",
      mistake: "Thinks Article 32 and Article 226 have the same scope.",
      remediation: "Article 226 is wider: High Courts issue writs for Fundamental Rights and other legal rights; Article 32 is for Fundamental Rights only.",
      fallback: { kind: "none" },
    },
    {
      id: "C02-M9",
      mistake: "Thinks writs can enforce only Fundamental Rights, in any court.",
      remediation: "Article 226 lets a High Court issue writs for Fundamental Rights and for any other purpose, such as an ordinary legal right.",
      fallback: { kind: "none" },
    },
    {
      id: "C02-M10",
      mistake: "Thinks Article 32 is only a power of the Supreme Court, not a Fundamental Right.",
      remediation: "Article 32 is in Part III: the right to move the Supreme Court to enforce Fundamental Rights is itself a Fundamental Right.",
      fallback: { kind: "concept", id: "C01" },
    },
    {
      id: "C02-M11",
      mistake: "Thinks the right under Article 32 can never be suspended.",
      remediation: "During a national emergency the President may suspend the right to move courts for Fundamental Rights (Article 359), except Articles 20 and 21.",
      fallback: { kind: "none" },
    },
    {
      id: "C02-M12",
      mistake: "Mixes up prohibition and certiorari: thinks prohibition can undo an order already passed.",
      remediation: "Prohibition stops a case that is still pending. Once the order is passed, the higher court quashes it by certiorari.",
      fallback: { kind: "none" },
    },
    {
      id: "C02-M13",
      mistake: "Treats mandamus as the writ for cancelling any wrong order by an authority.",
      remediation: "Mandamus commands a duty to be done; it does not cancel an order. A tribunal's order passed beyond its jurisdiction is quashed by certiorari.",
      fallback: { kind: "none" },
    },
    {
      id: "C02-M14",
      mistake: "Thinks mandamus lies against every public office holder, the Governor included.",
      remediation: "Mandamus cannot be issued against the President or a Governor. It can be issued to most other public officials and public bodies, for a duty the law makes compulsory.",
      fallback: { kind: "none" },
    },
    {
      id: "C02-M15",
      mistake: "Thinks mandamus can be issued against private persons, to enforce a contract.",
      remediation: "Mandamus lies against public officials and bodies doing a public duty, not to enforce a private contract, which needs an ordinary suit. A private contract is enforced by an ordinary suit.",
      fallback: { kind: "none" },
    },
  ],
  items: [
    {
      id: "C02-Q1",
      source: { kind: "pyqvault-practice", ref: "nda/fundamental-rights-dpsp-and-local-governance/2021 Sep efbd8adc" },
      stem: t`Which one of the following is NOT a writ?`,
      verify: { kind: "value", inputs: {  }, params: { q: "notwrit" } },
      options: [
        { key: "A", text: t`Severability`, correct: true, value: "severability_w" },
        { key: "B", text: t`Prohibition`, correct: false, misconceptionId: "C02-M1", value: "prohibition_w" },
        { key: "C", text: t`Certiorari`, correct: false, misconceptionId: "C02-M2", value: "certiorari_w" },
        { key: "D", text: t`Habeas corpus`, correct: false, misconceptionId: "C02-M3", value: "habeas_corpus_w" },
      ],
      solution: {
        steps: [
          t`Articles 32 and 226 name five writs: habeas corpus, mandamus, prohibition, certiorari and quo warranto.`,
          t`Severability is not a writ: it is the rule that a court strikes down only the invalid part of a law, where that part can be separated.`,
        ],
      },
    },
    {
      id: "C02-Q2",
      source: { kind: "pyqvault-practice", ref: "nda/fundamental-rights-dpsp-and-local-governance/practice cfe9969b" },
      stem: t`By issuing a writ, a court declared that the respondent was not entitled to a public office he was holding. Which writ is that?`,
      verify: { kind: "value", inputs: {  }, params: { q: "office" } },
      options: [
        { key: "A", text: t`Mandamus`, correct: false, misconceptionId: "C02-M4", value: "mandamus_w" },
        { key: "B", text: t`Prohibition`, correct: false, misconceptionId: "C02-M5", value: "prohibition_w" },
        { key: "C", text: t`Habeas corpus`, correct: false, misconceptionId: "C02-M6", value: "habeas_corpus_w" },
        { key: "D", text: t`Quo warranto`, correct: true, value: "quo_warranto_w" },
      ],
      solution: {
        steps: [
          t`Quo warranto means 'by what authority'.`,
          t`It tests a person's claim to a public office; if the claim fails, the court declares him not entitled to it.`,
        ],
      },
    },
    {
      id: "C02-Q3",
      source: { kind: "authored" },
      stem: t`A government officer violates a person's right under an ordinary law. It is a legal right, but not a Fundamental Right. Which court can issue a writ to enforce it?`,
      verify: { kind: "value", inputs: {  }, params: { q: "legalright" } },
      options: [
        { key: "A", text: t`Neither: writs can enforce only Fundamental Rights`, correct: false, misconceptionId: "C02-M9", value: "neither_court" },
        { key: "B", text: t`A High Court, under Article 226`, correct: true, value: "high_court_226" },
        { key: "C", text: t`The Supreme Court, under Article 32`, correct: false, misconceptionId: "C02-M7", value: "supreme_court_32" },
        { key: "D", text: t`Either court: the Supreme Court under Article 32 or a High Court under Article 226`, correct: false, misconceptionId: "C02-M8", value: "either_court" },
      ],
      solution: {
        steps: [
          t`Article 32 lets the Supreme Court issue writs only for Fundamental Rights.`,
          t`Article 226 lets a High Court issue writs for Fundamental Rights and for any other purpose.`,
          t`So a High Court, under Article 226, can enforce this legal right.`,
        ],
      },
    },
    {
      id: "C02-Q4",
      source: { kind: "authored" },
      stem: t`Consider the following statements: (1) The right to move the Supreme Court under Article 32 is itself a Fundamental Right. (2) A High Court can issue writs to enforce legal rights other than Fundamental Rights. (3) The right under Article 32 can never be suspended, even during a national emergency. Which of these is/are correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "statements" } },
      options: [
        { key: "A", text: t`1, 2 and 3`, correct: false, misconceptionId: "C02-M11", value: "s_1_2_3" },
        { key: "B", text: t`1 and 2 only`, correct: true, value: "s_1_2" },
        { key: "C", text: t`1 and 3 only`, correct: false, misconceptionId: "C02-M9", value: "s_1_3" },
        { key: "D", text: t`2 and 3 only`, correct: false, misconceptionId: "C02-M10", value: "s_2_3" },
      ],
      solution: {
        steps: [
          t`(1) is correct: Article 32 is in Part III, so the right is itself a Fundamental Right.`,
          t`(2) is correct: Article 226 also covers other legal rights.`,
          t`(3) is wrong: in a national emergency the President may suspend it (Article 359), except for Articles 20 and 21.`,
          t`So 1 and 2 only.`,
        ],
      },
    },
    {
      id: "C02-Q5",
      source: { kind: "authored" },
      stem: t`A tribunal heard a case that the law did not allow it to hear, and it has already passed its order. Which remedy lets the High Court set that order aside?`,
      verify: { kind: "value", inputs: {  }, params: { q: "passed" } },
      options: [
        { key: "A", text: t`A writ of mandamus`, correct: false, misconceptionId: "C02-M13", value: "mandamus_w" },
        { key: "B", text: t`A writ of certiorari`, correct: true, value: "certiorari_w" },
        { key: "C", text: t`A writ of prohibition`, correct: false, misconceptionId: "C02-M12", value: "prohibition_w" },
        { key: "D", text: t`No writ: only an appeal can set it aside`, correct: false, misconceptionId: "C02-M2", value: "appeal_only" },
      ],
      solution: {
        steps: [
          t`The tribunal acted beyond its jurisdiction, and its order is already passed.`,
          t`Prohibition only stops a pending case; it cannot undo an order.`,
          t`Certiorari is the writ that quashes such an order.`,
        ],
      },
    },
    {
      id: "C02-Q6",
      source: { kind: "authored" },
      stem: t`The writ of prohibition is issued by a higher court to`,
      verify: { kind: "value", inputs: {  }, params: { q: "prohibition" } },
      options: [
        { key: "A", text: t`a lower court or tribunal, to stop it exceeding its jurisdiction`, correct: true, value: "stop_exceeding" },
        { key: "B", text: t`the government, to ban liquor and harmful drugs`, correct: false, misconceptionId: "C02-M1", value: "ban_liquor" },
        { key: "C", text: t`a public official, to bar him from an office he has no right to`, correct: false, misconceptionId: "C02-M5", value: "bar_from_office" },
        { key: "D", text: t`a lower court or tribunal, to quash an order it has already passed`, correct: false, misconceptionId: "C02-M12", value: "quash_passed" },
      ],
      solution: {
        steps: [
          t`Prohibition, 'to forbid', goes from a higher court to a lower court or tribunal.`,
          t`It stops the lower court from going beyond its jurisdiction while the case is pending.`,
          t`Quashing an order already passed is certiorari.`,
        ],
      },
    },
    {
      id: "C02-Q7",
      source: { kind: "authored" },
      stem: t`A High Court can issue a writ of mandamus to which one of the following?`,
      verify: { kind: "value", inputs: {  }, params: { q: "mandamus" } },
      options: [
        { key: "A", text: t`A municipal corporation, to do a duty the law puts on it`, correct: true, value: "municipal_duty" },
        { key: "B", text: t`The Governor of the State, to do a duty of his office`, correct: false, misconceptionId: "C02-M14", value: "governor_duty" },
        { key: "C", text: t`A private company, to keep a contract it made with a supplier`, correct: false, misconceptionId: "C02-M15", value: "private_contract" },
        { key: "D", text: t`A public office holder, to show by what authority he holds it`, correct: false, misconceptionId: "C02-M4", value: "show_authority" },
      ],
      solution: {
        steps: [
          t`Mandamus orders a public official or public body to do a duty the law puts on it.`,
          t`A municipal corporation is a public body, so mandamus can be issued to it.`,
          t`It cannot be issued against a Governor or a private company; testing a claim to an office is quo warranto.`,
        ],
      },
    },
  ],
};
