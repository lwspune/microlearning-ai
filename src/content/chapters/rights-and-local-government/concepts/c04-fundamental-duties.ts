import type { Concept } from "../../../types.ts";
import * as F from "../figures.ts";

const t = String.raw;

export const c04: Concept = {
  id: "C04",
  status: "approved",
  hook: {
    prompt: t`Part III tells the State what it owes you. Does the Constitution also say what you owe the country?`,
    reveal: t`Yes. Article 51A, in Part IVA, lists the Fundamental Duties of every citizen, such as safeguarding public property and striving towards excellence. No court enforces them directly.`,
  },
  explanation: {
    intuition: [
      t`A **duty** is something a person ought to do.`,
      t`The **Fundamental Duties** are the duties the Constitution asks of every citizen of India.`,
      t`Rights are what a citizen can claim; duties are what a citizen owes the country and fellow citizens.`,
      t`They fill **Part IVA**, which has a single article, Article 51A.`,
      t`**Non-justiciable** means no court will directly enforce it. The Fundamental Duties are non-justiciable.`,
      t`They remind citizens of good citizenship, and Parliament may back them with laws.`,
    ],
    figure: F.dutiesIdea,
    formal: [
      {
        title: "How Part IVA came",
        figure: F.dutiesHistory,
        points: [
          t`The Constitution of 1950 had no list of citizens' duties.`,
          t`In 1976 the **Swaran Singh Committee** advised adding Fundamental Duties. It suggested eight.`,
          t`The 42nd Amendment (1976) added ten, as Part IVA, Article 51A.`,
          t`The idea followed the Constitution of the USSR.`,
          t`The 86th Amendment (2002) added an eleventh, clause (k), on education.`,
          t`So Article 51A lists eleven duties today, clauses (a) to (k).`,
        ],
      },
      {
        title: "Duties (a) to (e)",
        figure: F.dutiesAtoE,
        points: [
          t`(a) Abide by the Constitution and respect its ideals and institutions, the National Flag and the National Anthem.`,
          t`(b) Cherish and follow the noble ideals that inspired the national struggle for freedom.`,
          t`(c) Uphold and protect the sovereignty, unity and integrity of India.`,
          t`(d) Defend the country and render national service when called upon to do so.`,
          t`(e) Promote harmony and the spirit of common brotherhood among all the people of India, beyond religious, linguistic, regional or sectional differences.`,
          t`(e) also asks citizens to renounce practices derogatory to the dignity of women.`,
        ],
      },
      {
        title: "Duties (f) to (k)",
        figure: F.dutiesFtoK,
        points: [
          t`(f) Value and preserve the rich heritage of our composite culture.`,
          t`(g) Protect and improve the natural environment, including forests, lakes, rivers and wild life, and have compassion for living creatures.`,
          t`(h) Develop the scientific temper, humanism and the spirit of inquiry and reform.`,
          t`(i) Safeguard public property and **abjure** (give up) violence.`,
          t`(j) Strive towards excellence in all spheres of individual and collective activity.`,
          t`(k), added in 2002: a parent or guardian is to provide opportunities for education to their child or ward between 6 and 14.`,
        ],
      },
      {
        title: "Citizens only",
        figure: F.dutiesCitizensOnly,
        points: [
          t`Article 51A begins: it shall be the duty of every citizen of India.`,
          t`So the duties bind citizens; they are not laid on foreigners.`,
          t`Many Fundamental Rights, such as Articles 14 and 21, protect foreigners too. The duties are narrower: citizens only.`,
          t`Part IVA asks citizens, not the State. Part IV, the Directive Principles, directs the State.`,
          t`Voting and paying taxes are not among the eleven duties; the committee's proposed tax duty was not adopted.`,
        ],
      },
      {
        title: "Without a court to enforce",
        figure: F.dutiesEnforcement,
        points: [
          t`No court enforces a Fundamental Duty directly; Article 32 is for enforcing Fundamental Rights.`,
          t`Parliament may make laws to enforce a duty.`,
          t`Courts may treat a law that gives effect to a duty as a reasonable law.`,
          t`The Constitution does not make a citizen's Fundamental Rights depend on doing the duties.`,
        ],
      },
      {
        title: "Parts III, IV and IVA",
        figure: F.threeParts,
        points: [
          t`Part III, Fundamental Rights: mainly limits on the State, and courts enforce them (Article 32).`,
          t`Part IV, Directive Principles: goals for the State, and no court enforces them (Article 37).`,
          t`Part IVA, Fundamental Duties: asked of citizens, and no court enforces them directly.`,
          t`The environment is in two Parts: Article 48A asks the State, Article 51A(g) asks citizens.`,
          t`So is education from 6 to 14: Article 21A is the child's right, Article 51A(k) the parent's duty.`,
          t`The 86th Amendment (2002) added both Article 21A and Article 51A(k), and rewrote Article 45.`,
        ],
      },
    ],
    worked: {
      figure: F.dutiesWorked,
      prompt: t`Which clause of Article 51A does each citizen follow? (a) A girl plants trees round a village lake. (b) A man refuses to damage buses in a protest. (c) A family refuses a custom that demeans women. (d) A boy stands still for the National Anthem.`,
      steps: [
        t`(a) Planting trees by a lake protects and improves the natural environment: clause (g).`,
        t`(b) Buses are public property; refusing violence against them is clause (i), safeguard public property and abjure violence.`,
        t`(c) Renouncing practices derogatory to the dignity of women is the second half of clause (e).`,
        t`(d) Respecting the National Anthem is part of clause (a), along with the Constitution and the National Flag.`,
      ],
      answer: t`(a) clause (g), (b) clause (i), (c) clause (e), (d) clause (a)`,
    },
    visualSpec: t`Eleven cards for clauses (a) to (k) of Article 51A, with (k) marked 2002; tapping a card sets it beside any matching article in Part III or Part IV.`,
  },
  misconceptions: [
    {
      id: "C04-M1",
      mistake: "Mixes up Part IV, the Directive Principles that direct the State, with Part IVA, the duties of citizens.",
      remediation: "Part IV (Articles 36 to 51) directs the State: a uniform civil code (Article 44), early childhood care (Article 45), the environment (Article 48A). Part IVA, Article 51A, lists citizens' duties, and the environment is there too, in clause (g).",
      fallback: { kind: "none" },
    },
    {
      id: "C04-M2",
      mistake: "Thinks the Fundamental Duties were in the original Constitution of 1950, alongside the Fundamental Rights.",
      remediation: "The Constitution of 1950 had no list of duties. The 42nd Amendment (1976) inserted Part IVA, Article 51A.",
      fallback: { kind: "none" },
    },
    {
      id: "C04-M3",
      mistake: "Credits the 44th Amendment (1978) with the Fundamental Duties.",
      remediation: "The 42nd Amendment (1976) added the Fundamental Duties. The 44th Amendment (1978) is the one that took the right to property out of Part III.",
      fallback: { kind: "none" },
    },
    {
      id: "C04-M4",
      mistake: "Knows the 86th Amendment (2002) only for Article 21A, the right to education, so misses clause (k) of Article 51A and counts ten duties.",
      remediation: "Besides Article 21A, the 86th Amendment (2002) added clause (k) to Article 51A: a parent or guardian is to provide opportunities for education to their child or ward of 6 to 14. So there are eleven duties.",
      fallback: { kind: "concept", id: "C01" },
    },
    {
      id: "C04-M5",
      mistake: "Takes the Swaran Singh Committee's eight suggested duties for the number the 42nd Amendment added.",
      remediation: "The Swaran Singh Committee suggested eight duties, but the 42nd Amendment (1976) added ten. With clause (k) of 2002, there are eleven.",
      fallback: { kind: "none" },
    },
    {
      id: "C04-M6",
      mistake: "Mixes up what the two amendments did to Article 51A: credits all of it to the 86th, or all eleven duties to the 42nd.",
      remediation: "The 42nd Amendment (1976) inserted Article 51A with ten duties. The 86th Amendment (2002) added only clause (k), the eleventh.",
      fallback: { kind: "none" },
    },
    {
      id: "C04-M7",
      mistake: "Thinks courts enforce the Fundamental Duties directly, as they enforce the Fundamental Rights.",
      remediation: "No court enforces a Fundamental Duty directly, and Article 51A carries no penalty. Parliament may make laws to enforce a duty; Article 32 is for Fundamental Rights.",
      fallback: { kind: "concept", id: "C01" },
    },
    {
      id: "C04-M8",
      mistake: "Thinks the Fundamental Duties bind foreigners in India too, as Articles 14 and 21 protect them.",
      remediation: "Article 51A says 'every citizen of India': the duties bind citizens only, though rights such as Articles 14 and 21 protect foreigners too.",
      fallback: { kind: "concept", id: "C01" },
    },
    {
      id: "C04-M9",
      mistake: "Thinks defending the country is a duty of the armed forces alone, not of every citizen.",
      remediation: "Article 51A(d) asks every citizen to defend the country and render national service when called upon to do so.",
      fallback: { kind: "none" },
    },
    {
      id: "C04-M10",
      mistake: "Thinks everyday civic duties, such as voting and paying taxes, are Fundamental Duties.",
      remediation: "Voting and paying taxes are not in Article 51A. Its eleven duties run from (a), respect for the Constitution, to (k), a parent's duty on education.",
      fallback: { kind: "none" },
    },
  ],
  items: [
    {
      id: "C04-Q1",
      source: { kind: "pyqvault-practice", ref: "nda/indian-constitution-making-foundation-and-amendments/2023 Apr 65ae6cbb" },
      stem: t`How did Article 51A, which lists the Fundamental Duties, come into the Constitution of India?`,
      verify: { kind: "value", inputs: {  }, params: { q: "amend" } },
      options: [
        { key: "A", text: t`By the 86th Amendment (2002)`, correct: false, misconceptionId: "C04-M6", value: "amend_86" },
        { key: "B", text: t`It was part of the original Constitution of 1950`, correct: false, misconceptionId: "C04-M2", value: "original_1950" },
        { key: "C", text: t`By the 42nd Amendment (1976)`, correct: true, value: "amend_42" },
        { key: "D", text: t`By the 44th Amendment (1978)`, correct: false, misconceptionId: "C04-M3", value: "amend_44" },
      ],
      solution: {
        steps: [
          t`The Constitution of 1950 had no list of duties.`,
          t`The 42nd Amendment (1976) inserted Part IVA, Article 51A, with ten duties.`,
          t`The 86th Amendment (2002) only added clause (k); the 44th Amendment (1978) did not touch Part IVA.`,
        ],
      },
    },
    {
      id: "C04-Q2",
      source: { kind: "pyqvault-practice", ref: "nda/fundamental-rights-dpsp-and-local-governance/practice 33599ba5" },
      stem: t`How many Fundamental Duties did the 42nd Amendment (1976) add, and how many does Article 51A list today?`,
      verify: { kind: "value", inputs: {  }, params: { q: "count" } },
      options: [
        { key: "A", text: t`Ten added in 1976; still ten today`, correct: false, misconceptionId: "C04-M4", value: "ten_ten" },
        { key: "B", text: t`Eight added in 1976; nine today`, correct: false, misconceptionId: "C04-M5", value: "eight_nine" },
        { key: "C", text: t`Eleven added in 1976; still eleven today`, correct: false, misconceptionId: "C04-M6", value: "eleven_eleven" },
        { key: "D", text: t`Ten added in 1976; eleven today`, correct: true, value: "ten_eleven" },
      ],
      solution: {
        steps: [
          t`The Swaran Singh Committee suggested eight duties; the 42nd Amendment (1976) added ten.`,
          t`The 86th Amendment (2002) added clause (k), the eleventh.`,
          t`So ten were added in 1976, and Article 51A lists eleven today.`,
        ],
      },
    },
    {
      id: "C04-Q3",
      source: { kind: "authored" },
      stem: t`Which one of these statements about the Fundamental Duties in Article 51A is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "which_true" } },
      options: [
        { key: "A", text: t`They bind foreigners living in India as well as citizens`, correct: false, misconceptionId: "C04-M8", value: "binds_foreigners" },
        { key: "B", text: t`They bind the State, guiding its laws as the Directive Principles do`, correct: false, misconceptionId: "C04-M1", value: "binds_state" },
        { key: "C", text: t`Parliament may make laws that enforce them, though no court enforces them directly`, correct: true, value: "parliament_laws" },
        { key: "D", text: t`Courts enforce them directly, as they enforce the Fundamental Rights`, correct: false, misconceptionId: "C04-M7", value: "courts_enforce" },
      ],
      solution: {
        steps: [
          t`No court enforces a Fundamental Duty directly, but Parliament may make laws to enforce one.`,
          t`Article 51A lays the duties on every citizen of India, not on foreigners.`,
          t`It asks citizens, not the State; the Directive Principles in Part IV direct the State.`,
        ],
      },
    },
    {
      id: "C04-Q4",
      source: { kind: "authored" },
      stem: t`What did the 86th Amendment (2002) add to Part IVA, the Fundamental Duties?`,
      verify: { kind: "value", inputs: {  }, params: { q: "amend86" } },
      options: [
        { key: "A", text: t`A duty on the State to provide early childhood care and education up to the age of six`, correct: false, misconceptionId: "C04-M1", value: "state_childcare" },
        { key: "B", text: t`Nothing: education for children of 6 to 14 became a right in Article 21A, not a duty`, correct: false, misconceptionId: "C04-M4", value: "nothing_iva" },
        { key: "C", text: t`Article 51A itself, with all eleven duties, education among them`, correct: false, misconceptionId: "C04-M6", value: "whole_51a" },
        { key: "D", text: t`A duty on a parent or guardian to provide education opportunities to their child or ward of 6 to 14`, correct: true, value: "clause_k" },
      ],
      solution: {
        steps: [
          t`The 86th Amendment (2002) added clause (k) to Article 51A.`,
          t`Clause (k): a parent or guardian is to provide opportunities for education to their child or ward between 6 and 14.`,
          t`The same amendment added Article 21A to Part III and rewrote Article 45, early childhood care, in Part IV.`,
        ],
      },
    },
    {
      id: "C04-Q5",
      source: { kind: "pyqvault-practice", ref: "nda/fundamental-rights-dpsp-and-local-governance/2021 Apr ff713158" },
      stem: t`Which one of the following is included in Article 51A (Part IVA) of the Constitution of India?`,
      verify: { kind: "value", inputs: {  }, params: { q: "in51a" } },
      options: [
        { key: "A", text: t`A power for courts to punish citizens who neglect these duties`, correct: false, misconceptionId: "C04-M7", value: "court_penalty" },
        { key: "B", text: t`A duty to develop the scientific temper and the spirit of inquiry`, correct: true, value: "scientific_temper" },
        { key: "C", text: t`A duty to work towards a uniform civil code for all citizens`, correct: false, misconceptionId: "C04-M1", value: "civil_code" },
        { key: "D", text: t`A duty to pay one's taxes in full and on time`, correct: false, misconceptionId: "C04-M10", value: "pay_taxes" },
      ],
      solution: {
        steps: [
          t`Article 51A(h) asks citizens to develop the scientific temper, humanism and the spirit of inquiry and reform.`,
          t`A uniform civil code is Article 44, a Directive Principle. Paying taxes is not in Article 51A.`,
          t`Article 51A carries no penalty, and no court enforces the duties directly.`,
        ],
      },
    },
    {
      id: "C04-Q6",
      source: { kind: "authored" },
      stem: t`Which one of these is NOT a Fundamental Duty under Article 51A?`,
      verify: { kind: "value", inputs: {  }, params: { q: "not_fd" } },
      options: [
        { key: "A", text: t`To vote in every election to the Lok Sabha and the state assemblies`, correct: true, value: "voting_d" },
        { key: "B", text: t`To protect and improve the natural environment, including forests, lakes, rivers and wild life`, correct: false, misconceptionId: "C04-M1", value: "environment_d" },
        { key: "C", text: t`As a parent or guardian, to provide opportunities for education to their child or ward of 6 to 14`, correct: false, misconceptionId: "C04-M4", value: "education_k_d" },
        { key: "D", text: t`To defend the country and render national service when called upon to do so`, correct: false, misconceptionId: "C04-M9", value: "defence_d" },
      ],
      solution: {
        steps: [
          t`Voting is not one of the eleven duties in Article 51A.`,
          t`Protecting the environment is clause (g), defending the country is clause (d), and the parent's duty on education is clause (k).`,
        ],
      },
    },
  ],
};
