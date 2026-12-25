import type { Concept } from "../../../types.ts";
import * as F from "../figures.ts";

const t = String.raw;

export const c03: Concept = {
  id: "C03",
  status: "approved",
  hook: {
    prompt: t`Part IV of the Constitution sets goals for the State that no court will enforce. Why write promises that no judge can make good into a constitution?`,
    reveal: t`Because laws, not courts, carry them out. Article 37 calls them fundamental in the governance of the country and makes applying them the State's duty in making laws.`,
  },
  explanation: {
    intuition: [
      t`A **directive** is an instruction. The **Directive Principles** instruct the State on the goals its laws should serve.`,
      t`Here the **State** has the same meaning as in Part III: the governments, Parliament, the state legislatures, and local and other authorities.`,
      t`They are **non-justiciable**: no court will enforce them (Article 37).`,
      t`They still guide governing: Article 37 makes it the State's duty to apply them in making laws.`,
      t`Fundamental Rights mostly say what the State must not do; Directive Principles say what it should work towards.`,
      t`Together they aim at a **welfare state**: one that works for people's livelihood, health, education and justice.`,
    ],
    figure: F.directivesIdea,
    formal: [
      {
        title: "What Part IV is",
        figure: F.partIV,
        points: [
          t`The Directive Principles of State Policy fill Part IV of the Constitution, Articles 36 to 51.`,
          t`Article 36 gives 'the State' the same meaning as Article 12 gives it in Part III.`,
          t`Article 37: these principles shall not be enforceable by any court.`,
          t`Article 37 adds that they are fundamental in the governance of the country, and the State must apply them in making laws.`,
          t`The idea was borrowed from the Constitution of Ireland.`,
          t`Dr B. R. Ambedkar called them a **novel feature** of the Constitution.`,
        ],
      },
      {
        title: "Justice, livelihood and work",
        figure: F.justiceCards,
        points: [
          t`Article 38: the State shall strive for a social order with justice, social, economic and political.`,
          t`Article 39(a): men and women equally should have an **adequate means of livelihood**.`,
          t`Article 39(b) and (c): material resources should serve the common good, and wealth should not concentrate to the common harm.`,
          t`Article 39(d): **equal pay for equal work** for both men and women.`,
          t`Article 39A: **equal justice and free legal aid**, so that no citizen is denied justice because of economic or other disabilities.`,
          t`Article 41: within the State's economic capacity, the right to work, to education and to public help in unemployment, old age, sickness and disablement.`,
        ],
      },
      {
        title: "Workers, villages and families",
        figure: F.workersCards,
        points: [
          t`Article 43: a **living wage** and a decent standard of life for workers, and cottage industries in rural areas.`,
          t`Article 40: the State shall organise **village panchayats** as units of self-government. It has been there since 1950.`,
          t`Article 44: the State shall endeavour to secure a **uniform civil code** for citizens throughout India.`,
          t`A **uniform civil code** would give all citizens one set of laws on marriage, divorce, inheritance and adoption, in place of separate personal laws.`,
          t`Article 45: early childhood care and education for all children until they complete the age of six.`,
        ],
      },
      {
        title: "Weaker sections and health",
        figure: F.weakerCards,
        points: [
          t`Article 46: promote with special care the educational and economic interests of the weaker sections.`,
          t`Article 46 names in particular the Scheduled Castes and the Scheduled Tribes, and asks the State to protect them from social injustice and exploitation.`,
          t`Article 47: raise nutrition, the standard of living and public health.`,
          t`Article 47 also asks for **prohibition** of intoxicating drinks and harmful drugs, except for medicinal purposes.`,
          t`Article 48: organise agriculture and animal husbandry on modern, scientific lines.`,
          t`Article 48 also asks the State to improve breeds and prohibit the slaughter of cows, calves and other milch and draught cattle.`,
        ],
      },
      {
        title: "Environment, heritage, courts, peace",
        figure: F.environmentCards,
        points: [
          t`Article 48A: protect and improve the **environment** and safeguard the forests and wild life.`,
          t`Article 49: protect monuments and places and objects of artistic or historic interest of national importance.`,
          t`Article 50: **separate the judiciary from the executive** in the public services of the State.`,
          t`Article 51: promote **international peace and security** and just and honourable relations between nations.`,
          t`Article 51 also asks for respect for international law and the settling of disputes by arbitration.`,
        ],
      },
      {
        title: "Added by amendments",
        figure: F.principlesAmendments,
        points: [
          t`The 42nd Amendment (1976) added Article 39A (free legal aid), Article 43A (workers in management) and Article 48A (environment).`,
          t`It also reworded Article 39(f), so children get chances to grow up in health, freedom and dignity.`,
          t`The 44th Amendment (1978) added Article 38(2): the State shall strive to **minimise inequalities in income**.`,
          t`The 86th Amendment (2002) made education for children of 6 to 14 a Fundamental Right, Article 21A.`,
          t`The same amendment rewrote Article 45 as early childhood care up to the age of six.`,
          t`The 97th Amendment (2011) added Article 43B, on co-operative societies.`,
        ],
      },
      {
        title: "Rights and Principles compared",
        figure: F.rightsVsPrinciples,
        points: [
          t`Fundamental Rights are in Part III; Directive Principles are in Part IV.`,
          t`A person can go to the Supreme Court under Article 32 to enforce a Fundamental Right. No court enforces a Directive Principle.`,
          t`A court can strike down a law that takes away a Fundamental Right, but not a law that falls short of a Directive Principle.`,
          t`Fundamental Rights mainly secure political democracy; Directive Principles aim at social and economic democracy.`,
          t`Part IVA, Article 51A, is a different list: the **Fundamental Duties** of citizens, added by the 42nd Amendment.`,
        ],
      },
    ],
    worked: {
      figure: F.threePartsWorked,
      prompt: t`Say whether each is a Fundamental Right, a Directive Principle or a Fundamental Duty: (a) a living wage for workers; (b) protecting monuments of national importance; (c) the freedom to practise any profession; (d) valuing India's composite culture.`,
      steps: [
        t`(a) A living wage is a goal for the State's laws: Article 43, a Directive Principle.`,
        t`(b) Protecting monuments is Article 49, another Directive Principle in Part IV.`,
        t`(c) The freedom to practise any profession is one of Article 19's freedoms: a Fundamental Right, in Part III.`,
        t`(d) Valuing and preserving our composite culture is asked of citizens: a Fundamental Duty, Article 51A, in Part IVA.`,
      ],
      answer: t`(a) Directive Principle, (b) Directive Principle, (c) Fundamental Right, (d) Fundamental Duty`,
    },
    visualSpec: t`A shelf of Part IV's articles as cards, each tagged with its subject and, for the added ones, the amendment that put it there; a toggle sets them beside Part III and Part IVA.`,
  },
  misconceptions: [
    {
      id: "C03-M1",
      mistake: "Thinks Article 45 still reads as in 1950, so takes education for children of 6 to 14 for a Directive Principle and dates Article 45's early childhood clause to an older amendment.",
      remediation: "The 86th Amendment (2002) made education for children of 6 to 14 a Fundamental Right, Article 21A. It also rewrote Article 45 as early childhood care up to the age of six.",
      fallback: { kind: "concept", id: "C01" },
    },
    {
      id: "C03-M2",
      mistake: "Thinks equal opportunity in government jobs is a Directive Principle, mixing it up with equal pay for equal work, Article 39(d).",
      remediation: "Equal opportunity in public employment is Article 16, a Fundamental Right that courts enforce. Equal pay for equal work is the Directive Principle, Article 39(d).",
      fallback: { kind: "concept", id: "C01" },
    },
    {
      id: "C03-M3",
      mistake: "Thinks every protection for workers is a Directive Principle, so puts the ban on forced labour in Part IV.",
      remediation: "Article 23 bans forced labour and traffic in human beings: it is a Fundamental Right. Part IV's worker clauses are goals, such as a living wage (Article 43).",
      fallback: { kind: "concept", id: "C01" },
    },
    {
      id: "C03-M4",
      mistake: "Thinks non-justiciable means the State may ignore the Directive Principles.",
      remediation: "No court enforces them, but Article 37 calls them fundamental in the governance of the country and makes applying them the State's duty in making laws.",
      fallback: { kind: "none" },
    },
    {
      id: "C03-M5",
      mistake: "Thinks the Directive Principles can be enforced in court, like the Fundamental Rights.",
      remediation: "Article 37 says the Directive Principles shall not be enforceable by any court. Courts enforce Fundamental Rights, under Article 32 and Article 226.",
      fallback: { kind: "concept", id: "C01" },
    },
    {
      id: "C03-M6",
      mistake: "Mixes up Part IV, the Directive Principles for the State, with Part IVA, the Fundamental Duties of citizens (Article 51A).",
      remediation: "Part IV (Articles 36 to 51) directs the State; Part IVA (Article 51A) lists citizens' duties. International peace is Article 51; the environment is in both, Articles 48A and 51A(g).",
      fallback: { kind: "none" },
    },
    {
      id: "C03-M7",
      mistake: "Credits the 42nd Amendment (1976) with Article 38(2), on minimising inequalities in income.",
      remediation: "The 44th Amendment (1978) added Article 38(2). The 42nd Amendment added Articles 39A, 43A and 48A.",
      fallback: { kind: "none" },
    },
    {
      id: "C03-M8",
      mistake: "Thinks village panchayats came into the Constitution only by amendment, in Part IX, so does not count Article 40 as a Directive Principle from 1950.",
      remediation: "Article 40 has asked the State to organise village panchayats since 1950. The 73rd Amendment (1992) later added Part IX on panchayats.",
      fallback: { kind: "none" },
    },
    {
      id: "C03-M9",
      mistake: "Thinks the Constitution is silent on goals it leaves to ordinary laws, such as a uniform civil code, prohibition or international peace.",
      remediation: "Part IV writes such goals down: Article 44 asks for a uniform civil code, Article 47 for prohibition and Article 51 for international peace.",
      fallback: { kind: "none" },
    },
    {
      id: "C03-M10",
      mistake: "Thinks the Preamble asks the State to promote international peace and security.",
      remediation: "The Preamble speaks of justice, liberty, equality and fraternity, not international peace. Article 51, a Directive Principle, asks for it.",
      fallback: { kind: "none" },
    },
  ],
  items: [
    {
      id: "C03-Q1",
      source: { kind: "pyqvault-practice", ref: "nda/fundamental-rights-dpsp-and-local-governance/2021 Sep 79174cdb" },
      stem: t`A **non-justiciable** right is one that no court will enforce. Which one of these is a non-justiciable right?`,
      verify: { kind: "value", inputs: {  }, params: { q: "nonjust" } },
      options: [
        { key: "A", text: t`The right to equal opportunity in government jobs`, correct: false, misconceptionId: "C03-M2", value: "public_jobs_r" },
        { key: "B", text: t`The right not to be made to do forced labour`, correct: false, misconceptionId: "C03-M3", value: "no_forced_labour_r" },
        { key: "C", text: t`The right to an adequate means of livelihood`, correct: true, value: "livelihood_r" },
        { key: "D", text: t`The right of children aged 6 to 14 to free and compulsory education`, correct: false, misconceptionId: "C03-M1", value: "education_6_14_r" },
      ],
      solution: {
        steps: [
          t`Non-justiciable rights are the Directive Principles in Part IV.`,
          t`An adequate means of livelihood for men and women equally is Article 39(a), a Directive Principle.`,
          t`Education for children of 6 to 14 (Article 21A), equal opportunity in government jobs (Article 16) and freedom from forced labour (Article 23) are Fundamental Rights.`,
        ],
      },
    },
    {
      id: "C03-Q2",
      source: { kind: "pyqvault-practice", ref: "nda/fundamental-rights-dpsp-and-local-governance/practice b9539f48" },
      stem: t`Article 37 of the Constitution says that the Directive Principles are`,
      verify: { kind: "value", inputs: {  }, params: { q: "art37" } },
      options: [
        { key: "A", text: t`enforceable in the courts, in the same way as the Fundamental Rights`, correct: false, misconceptionId: "C03-M5", value: "courts_enforce" },
        { key: "B", text: t`duties of citizens rather than of the State, which no court can enforce`, correct: false, misconceptionId: "C03-M6", value: "citizens_duties" },
        { key: "C", text: t`not enforceable by any court, yet the State has a duty to apply them in making laws`, correct: true, value: "no_court_state_duty" },
        { key: "D", text: t`advisory only, so the State is free to ignore them in making laws`, correct: false, misconceptionId: "C03-M4", value: "no_court_state_free" },
      ],
      solution: {
        steps: [
          t`Article 37: the provisions of Part IV shall not be enforceable by any court.`,
          t`It adds that they are fundamental in the governance of the country, and the State has a duty to apply them in making laws.`,
          t`They direct the State, not citizens; citizens' duties are in Part IVA.`,
        ],
      },
    },
    {
      id: "C03-Q3",
      source: { kind: "pyqvault-practice", ref: "nda/fundamental-rights-dpsp-and-local-governance/2020 Apr 88ebcf56" },
      stem: t`Which one of these Directive Principles was inserted by the 42nd Amendment (1976)?`,
      verify: { kind: "value", inputs: {  }, params: { q: "amend42" } },
      options: [
        { key: "A", text: t`Minimising inequalities in income`, correct: false, misconceptionId: "C03-M7", value: "income_inequality_38_2" },
        { key: "B", text: t`Early childhood care and education up to the age of six`, correct: false, misconceptionId: "C03-M1", value: "early_childhood_45" },
        { key: "C", text: t`Organisation of village panchayats`, correct: false, misconceptionId: "C03-M8", value: "village_panchayats_40" },
        { key: "D", text: t`Equal justice and free legal aid`, correct: true, value: "legal_aid_39a" },
      ],
      solution: {
        steps: [
          t`The 42nd Amendment (1976) inserted Article 39A, equal justice and free legal aid, with Articles 43A and 48A.`,
          t`Minimising inequalities in income is Article 38(2), added by the 44th Amendment (1978).`,
          t`Article 45's early childhood care came with the 86th Amendment (2002); village panchayats (Article 40) date from 1950.`,
        ],
      },
    },
    {
      id: "C03-Q4",
      source: { kind: "pyqvault-practice", ref: "nda/fundamental-rights-dpsp-and-local-governance/2018 Sep 0edda0e4" },
      stem: t`Which one of these is NOT a Directive Principle of State Policy?`,
      verify: { kind: "value", inputs: {  }, params: { q: "notdpsp" } },
      options: [
        { key: "A", text: t`Organisation of village panchayats`, correct: false, misconceptionId: "C03-M8", value: "panchayats_40" },
        { key: "B", text: t`A uniform civil code for citizens`, correct: false, misconceptionId: "C03-M9", value: "uniform_civil_code_44" },
        { key: "C", text: t`Abolition of untouchability`, correct: true, value: "untouchability_abolition" },
        { key: "D", text: t`Protection of the environment, forests and wild life`, correct: false, misconceptionId: "C03-M6", value: "environment_48a" },
      ],
      solution: {
        steps: [
          t`Untouchability is abolished by Article 17, a Fundamental Right in Part III.`,
          t`The environment (Article 48A), village panchayats (Article 40) and a uniform civil code (Article 44) are all Directive Principles.`,
        ],
      },
    },
    {
      id: "C03-Q5",
      source: { kind: "pyqvault-practice", ref: "nda/fundamental-rights-dpsp-and-local-governance/practice c6707465" },
      stem: t`Where does the Constitution of India ask for the promotion of international peace and security?`,
      verify: { kind: "value", inputs: {  }, params: { q: "peace" } },
      options: [
        { key: "A", text: t`In the Directive Principles of State Policy`, correct: true, value: "peace_dpsp" },
        { key: "B", text: t`In the Fundamental Duties`, correct: false, misconceptionId: "C03-M6", value: "peace_duties" },
        { key: "C", text: t`In the Preamble`, correct: false, misconceptionId: "C03-M10", value: "peace_preamble" },
        { key: "D", text: t`Nowhere: it is left to the government of the day`, correct: false, misconceptionId: "C03-M9", value: "peace_nowhere" },
      ],
      solution: {
        steps: [
          t`Article 51, the last Directive Principle, asks the State to promote international peace and security.`,
          t`The Preamble does not mention it, and none of the Fundamental Duties in Article 51A does.`,
        ],
      },
    },
    {
      id: "C03-Q6",
      source: { kind: "pyqvault-practice", ref: "nda/fundamental-rights-dpsp-and-local-governance/practice 7583f91e" },
      stem: t`A citizen asks a High Court to order her state government to ban liquor, saying the Directive Principles call for it. Which statement about the law is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "art47" } },
      options: [
        { key: "A", text: t`Article 47 asks the State to work for prohibition, but Article 37 bars any court from enforcing it`, correct: true, value: "art47_no_court_state_duty" },
        { key: "B", text: t`Article 47 asks the State to work for prohibition, but the State is free to ignore it`, correct: false, misconceptionId: "C03-M4", value: "art47_state_free" },
        { key: "C", text: t`Article 47 asks the State to work for prohibition, and a court can enforce it like a Fundamental Right`, correct: false, misconceptionId: "C03-M5", value: "art47_court_orders" },
        { key: "D", text: t`The Constitution says nothing about intoxicating drinks: only state laws deal with them`, correct: false, misconceptionId: "C03-M9", value: "art47_not_in_constitution" },
      ],
      solution: {
        steps: [
          t`Article 47 asks the State to work for prohibition of intoxicating drinks, except for medicinal purposes.`,
          t`It is a Directive Principle, and Article 37 says no court can enforce Part IV.`,
          t`Article 37 still makes applying it the State's duty in making laws: the State is not free to ignore it.`,
        ],
      },
    },
  ],
};
