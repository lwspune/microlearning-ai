import type { Concept } from "../../../types.ts";
import * as F from "../figures.ts";

const t = String.raw;

export const c01: Concept = {
  id: "C01",
  status: "approved",
  hook: {
    prompt: t`A right that no court will enforce is only a promise. What turns India's Fundamental Rights into more than promises?`,
    reveal: t`Article 32: a person whose Fundamental Right is violated can go straight to the Supreme Court. Dr B. R. Ambedkar called it the very soul and heart of the Constitution.`,
  },
  explanation: {
    intuition: [
      t`A **right** is a claim a person can make that others, and the government, must respect.`,
      t`A **Fundamental Right** is one that the Constitution itself guarantees, in Part III.`,
      t`Here the **State** means the governments, Parliament, the state legislatures and other public authorities.`,
      t`Fundamental Rights mainly limit the State; a few, like Articles 17, 23 and 24, bind private persons too.`,
      t`A law that takes away a Fundamental Right can be struck down by the courts.`,
      t`**Justiciable** means a court will enforce it. Fundamental Rights are justiciable; the Directive Principles in Part IV are not.`,
    ],
    figure: F.rightsBindState,
    formal: [
      {
        title: "Six groups of rights",
        figure: F.sixGroups,
        points: [
          t`**Right to Equality**: Articles 14 to 18.`,
          t`**Right to Freedom**: Articles 19 to 22.`,
          t`**Right against Exploitation**: Articles 23 and 24.`,
          t`**Right to Freedom of Religion**: Articles 25 to 28.`,
          t`**Cultural and Educational Rights**: Articles 29 and 30.`,
          t`**Right to Constitutional Remedies**: Article 32, the right to go to the Supreme Court to enforce the others.`,
        ],
      },
      {
        title: "Right to Equality",
        figure: F.article15Grounds,
        points: [
          t`Article 14: the State shall not deny to any person **equality before the law** or the **equal protection of the laws**.`,
          t`Article 15: no discrimination against a citizen on grounds only of religion, race, caste, sex or place of birth.`,
          t`Language is not in Article 15's list; Articles 29 and 30 protect language and culture.`,
          t`Article 15 still lets the State make special provisions for women, children and backward classes.`,
          t`Article 16: equal opportunity for all citizens in public employment, that is, government jobs.`,
          t`Article 17 abolishes untouchability. Article 18 abolishes titles, except military and academic distinctions.`,
        ],
      },
      {
        title: "Rule of law",
        figure: F.ruleOfLaw,
        points: [
          t`The **rule of law** means the law is supreme, and the same ordinary law applies to everyone.`,
          t`Article 14 brings it into the Constitution; a few, such as the President and Governors (Article 361), are exempt from courts.`,
          t`Its opposite is **arbitrary power**: rule by a ruler's will, with special privileges and immunities for a few.`,
          t`Equality before the law is a part of the rule of law; arbitrary power is its opposite.`,
        ],
      },
      {
        title: "Right to Freedom",
        figure: F.rightToFreedom,
        points: [
          t`Article 19 gives citizens six freedoms: speech and expression, assembly, association, movement, residence and profession.`,
          t`These freedoms are not absolute: the State may place **reasonable restrictions** on them, for example for public order.`,
          t`Article 20 protects a person accused of an offence; Article 22 protects a person who is arrested.`,
          t`Article 21: no person shall lose life or personal liberty except by procedure established by law.`,
          t`In the Puttaswamy case (2017), the Supreme Court held that the right to privacy is part of Article 21.`,
          t`Article 21A, added by the 86th Amendment (2002), gives children of 6 to 14 free and compulsory education.`,
        ],
      },
      {
        title: "Exploitation, religion and culture",
        figure: F.exploitationReligionCulture,
        points: [
          t`Article 23 bans traffic in human beings and forced labour (begar).`,
          t`Article 24 bars children below 14 from work in factories, mines and other hazardous jobs.`,
          t`Article 25: all persons may freely profess, practise and propagate religion, subject to public order, morality and health.`,
          t`Articles 26 to 28 cover managing religious affairs, taxes for a religion and religious instruction.`,
          t`Article 29 lets any section of citizens conserve its own language, script or culture.`,
          t`Article 30 lets minorities, of religion or language, set up and run their own educational institutions.`,
        ],
      },
      {
        title: "Citizens only, or everyone",
        figure: F.citizensOnly,
        points: [
          t`Only citizens have the rights in Articles 15, 16, 19, 29 and 30.`,
          t`Most others, such as Articles 14, 20, 21 and 25, protect every person in India, foreigners included.`,
          t`So a foreign tourist has equality before the law and the right to life, but not Article 19's six freedoms.`,
        ],
      },
      {
        title: "The right to property",
        figure: F.propertyRight,
        points: [
          t`In 1950 there was a seventh group: the right to property, in Articles 19(1)(f) and 31.`,
          t`The 44th Amendment (1978) removed it from Part III.`,
          t`It is now Article 300A: no person shall be deprived of property save by authority of law.`,
          t`So it is a constitutional right, not a Fundamental Right: it cannot be enforced through Article 32.`,
        ],
      },
    ],
    worked: {
      figure: F.sixGroupsPicks,
      prompt: t`Name the group of Fundamental Rights each article belongs to: (a) Article 23, no forced labour; (b) Article 16, public employment; (c) Article 29, language and culture; (d) Article 22, protection on arrest.`,
      steps: [
        t`(a) Forced labour is exploitation: Article 23 is in the Right against Exploitation (Articles 23 and 24).`,
        t`(b) Article 16 lies in Articles 14 to 18: the Right to Equality.`,
        t`(c) Article 29 lies in Articles 29 and 30: the Cultural and Educational Rights.`,
        t`(d) Article 22 lies in Articles 19 to 22: the Right to Freedom.`,
      ],
      answer: t`(a) against exploitation, (b) equality, (c) cultural and educational, (d) freedom`,
    },
    visualSpec: t`A board of the six groups as cards: tapping an article number shows its right and whether it covers citizens only or every person.`,
  },
  misconceptions: [
    {
      id: "C01-M1",
      mistake: "Thinks sex is not a barred ground, because Article 15(3) allows special provisions for women.",
      remediation: "Sex is one of Article 15's five grounds. Special provisions for women are allowed as help, not as discrimination.",
      fallback: { kind: "none" },
    },
    {
      id: "C01-M2",
      mistake: "Thinks caste is not a barred ground, because the State may reserve seats for backward classes.",
      remediation: "Caste is one of Article 15's five grounds. Article 15(4) still lets the State help backward classes, Scheduled Castes and Scheduled Tribes.",
      fallback: { kind: "none" },
    },
    {
      id: "C01-M3",
      mistake: "Mixes up place of birth with residence, which some public jobs may require (Article 16(3)), so thinks place of birth is allowed.",
      remediation: "Place of birth is one of Article 15's five grounds. Residence is not on that list; Article 16(3) lets Parliament require residence for some public jobs.",
      fallback: { kind: "none" },
    },
    {
      id: "C01-M4",
      mistake: "Thinks Article 14's equality before the law is for citizens only.",
      remediation: "Article 14 speaks of 'any person': foreigners in India also have equality before the law.",
      fallback: { kind: "none" },
    },
    {
      id: "C01-M5",
      mistake: "Thinks the right to life and personal liberty (Article 21) is for citizens only.",
      remediation: "Article 21 says 'no person': it protects everyone in India, citizen or foreigner.",
      fallback: { kind: "none" },
    },
    {
      id: "C01-M6",
      mistake: "Thinks freedom of religion (Article 25) is for citizens only.",
      remediation: "Article 25 gives the freedom of religion to all persons, not only citizens.",
      fallback: { kind: "none" },
    },
    {
      id: "C01-M7",
      mistake: "Confuses Article 14 with Article 16, equal opportunity in public employment.",
      remediation: "Article 16 is about government jobs. Article 14 is the general rule: equality before the law and equal protection of the laws.",
      fallback: { kind: "none" },
    },
    {
      id: "C01-M8",
      mistake: "Thinks the right to equality means an equal share of wealth, which is an aim of the Directive Principles.",
      remediation: "Article 14 is legal equality. Sharing material resources for the common good is a Directive Principle (Article 39), not Article 14.",
      fallback: { kind: "none" },
    },
    {
      id: "C01-M9",
      mistake: "Thinks privacy is one of the six freedoms of Article 19.",
      remediation: "Article 19's six freedoms do not include privacy. The Supreme Court read privacy into Article 21, life and personal liberty.",
      fallback: { kind: "none" },
    },
    {
      id: "C01-M10",
      mistake: "Thinks a right not written in Part III can only be a Directive Principle.",
      remediation: "Courts can read rights into Part III's words. Privacy was read into Article 21 in 2017 and is enforceable, unlike a Directive Principle.",
      fallback: { kind: "none" },
    },
    {
      id: "C01-M11",
      mistake: "Thinks privacy is not a Fundamental Right, because Part III never uses the word.",
      remediation: "In the Puttaswamy case (2017), nine judges held that privacy is part of the right to life and personal liberty, Article 21.",
      fallback: { kind: "none" },
    },
    {
      id: "C01-M12",
      mistake: "Thinks education is only a Directive Principle, as it was in 1950.",
      remediation: "The 86th Amendment (2002) added Article 21A: free and compulsory education for children of 6 to 14 is a Fundamental Right.",
      fallback: { kind: "none" },
    },
    {
      id: "C01-M13",
      mistake: "Thinks minorities' right to run their own schools and colleges is only a privilege given by law.",
      remediation: "Article 30 is a Fundamental Right, one of the Cultural and Educational Rights.",
      fallback: { kind: "none" },
    },
    {
      id: "C01-M14",
      mistake: "Thinks untouchability is outlawed only by an Act of Parliament, not by Part III.",
      remediation: "Article 17 itself abolishes untouchability and forbids its practice in any form; it is part of the Right to Equality.",
      fallback: { kind: "none" },
    },
    {
      id: "C01-M15",
      mistake: "Thinks the right to property is still a Fundamental Right.",
      remediation: "The 44th Amendment (1978) removed the right to property from Part III. It is now Article 300A, outside Part III.",
      fallback: { kind: "none" },
    },
    {
      id: "C01-M16",
      mistake: "Thinks a right taken out of Part III moved into the Directive Principles.",
      remediation: "The right to property went to Article 300A in Part XII. It is a constitutional right: a court can still protect it.",
      fallback: { kind: "none" },
    },
    {
      id: "C01-M17",
      mistake: "Thinks removing the right to property from Part III left property with no protection.",
      remediation: "Article 300A still says no person shall be deprived of property save by authority of law. Only a law can take it.",
      fallback: { kind: "none" },
    },
  ],
  items: [
    {
      id: "C01-Q1",
      source: { kind: "pyqvault-practice", ref: "nda/fundamental-rights-dpsp-and-local-governance/practice 5910cd80" },
      stem: t`Article 15 bars the State from discriminating against citizens on certain grounds. Which of these grounds is NOT in its list?`,
      verify: { kind: "value", inputs: {  }, params: { q: "art15" } },
      options: [
        { key: "A", text: t`Language`, correct: true, value: "language_g" },
        { key: "B", text: t`Sex`, correct: false, misconceptionId: "C01-M1", value: "sex_g" },
        { key: "C", text: t`Caste`, correct: false, misconceptionId: "C01-M2", value: "caste_g" },
        { key: "D", text: t`Place of birth`, correct: false, misconceptionId: "C01-M3", value: "place_of_birth_g" },
      ],
      solution: {
        steps: [
          t`Article 15 lists five grounds: religion, race, caste, sex and place of birth.`,
          t`Language is not one of them; Articles 29 and 30 protect language and culture.`,
        ],
      },
    },
    {
      id: "C01-Q2",
      source: { kind: "pyqvault-practice", ref: "nda/fundamental-rights-dpsp-and-local-governance/2019 Apr dc45b602" },
      stem: t`The Fundamental Right in which one of these Articles is available only to citizens of India?`,
      verify: { kind: "value", inputs: {  }, params: { q: "citizens" } },
      options: [
        { key: "A", text: t`Article 19`, correct: true, value: "article_19" },
        { key: "B", text: t`Article 14`, correct: false, misconceptionId: "C01-M4", value: "article_14" },
        { key: "C", text: t`Article 21`, correct: false, misconceptionId: "C01-M5", value: "article_21" },
        { key: "D", text: t`Article 25`, correct: false, misconceptionId: "C01-M6", value: "article_25" },
      ],
      solution: {
        steps: [
          t`Articles 15, 16, 19, 29 and 30 are for citizens only.`,
          t`Articles 14, 21 and 25 speak of persons ('any person', 'no person', 'all persons'), so foreigners have them too.`,
          t`So the citizens-only right here is Article 19, the six freedoms.`,
        ],
      },
    },
    {
      id: "C01-Q3",
      source: { kind: "pyqvault-practice", ref: "nda/fundamental-rights-dpsp-and-local-governance/practice 44324a99" },
      stem: t`Article 14 of the Constitution guarantees`,
      verify: { kind: "value", inputs: {  }, params: { q: "art14" } },
      options: [
        { key: "A", text: t`equal opportunity in government jobs, to citizens only`, correct: false, misconceptionId: "C01-M7", value: "public_jobs_e" },
        { key: "B", text: t`an equal share of the country's wealth, to every citizen`, correct: false, misconceptionId: "C01-M8", value: "equal_resources_e" },
        { key: "C", text: t`equality before the law and the equal protection of the laws, to every person`, correct: true, value: "equality_every_person" },
        { key: "D", text: t`equality before the law and the equal protection of the laws, to citizens only`, correct: false, misconceptionId: "C01-M4", value: "equality_citizens_only" },
      ],
      solution: {
        steps: [
          t`Article 14: the State shall not deny to any person equality before the law or the equal protection of the laws.`,
          t`It says 'any person', so it covers foreigners in India as well as citizens.`,
          t`Government jobs are Article 16; sharing wealth is a Directive Principle aim.`,
        ],
      },
    },
    {
      id: "C01-Q4",
      source: { kind: "pyqvault-practice", ref: "nda/fundamental-rights-dpsp-and-local-governance/practice 67137e08" },
      stem: t`In 2017 the Supreme Court held that the right to privacy is an intrinsic part of`,
      verify: { kind: "value", inputs: {  }, params: { q: "privacy" } },
      options: [
        { key: "A", text: t`Article 21, the right to life and personal liberty`, correct: true, value: "privacy_art21" },
        { key: "B", text: t`Article 19, as a seventh freedom added to its list`, correct: false, misconceptionId: "C01-M9", value: "privacy_art19" },
        { key: "C", text: t`the Directive Principles in Part IV, which courts do not enforce`, correct: false, misconceptionId: "C01-M10", value: "privacy_dpsp" },
        { key: "D", text: t`no Article: privacy is not a Fundamental Right`, correct: false, misconceptionId: "C01-M11", value: "privacy_not_fr" },
      ],
      solution: {
        steps: [
          t`Part III does not use the word privacy.`,
          t`In the Puttaswamy case (2017), nine judges held that privacy is part of Article 21, the right to life and personal liberty.`,
        ],
      },
    },
    {
      id: "C01-Q5",
      source: { kind: "pyqvault-practice", ref: "nda/fundamental-rights-dpsp-and-local-governance/2021 Sep 326060a5" },
      stem: t`Which one of the following is NOT a part of the Fundamental Rights?`,
      verify: { kind: "value", inputs: {  }, params: { q: "notfr" } },
      options: [
        { key: "A", text: t`The right to be given titles by the State`, correct: true, value: "titles_r" },
        { key: "B", text: t`The right of children aged 6 to 14 to free education`, correct: false, misconceptionId: "C01-M12", value: "education_r" },
        { key: "C", text: t`The right of minorities to set up and run educational institutions`, correct: false, misconceptionId: "C01-M13", value: "minority_institutions_r" },
        { key: "D", text: t`The right against untouchability`, correct: false, misconceptionId: "C01-M14", value: "untouchability_r" },
      ],
      solution: {
        steps: [
          t`Article 18 abolishes titles: the State may give no title except a military or academic distinction.`,
          t`So there is no right to be given titles.`,
          t`Education (Article 21A), minority institutions (Article 30) and the ban on untouchability (Article 17) are all Fundamental Rights.`,
        ],
      },
    },
    {
      id: "C01-Q6",
      source: { kind: "pyqvault-practice", ref: "nda/fundamental-rights-dpsp-and-local-governance/practice e09d753b" },
      stem: t`The 44th Amendment (1978) took the right to property out of Part III. Today the right to property is`,
      verify: { kind: "value", inputs: {  }, params: { q: "property" } },
      options: [
        { key: "A", text: t`a Directive Principle in Part IV`, correct: false, misconceptionId: "C01-M16", value: "directive_property" },
        { key: "B", text: t`unprotected: the State may take property without any law`, correct: false, misconceptionId: "C01-M17", value: "no_protection" },
        { key: "C", text: t`a constitutional right under Article 300A, outside Part III`, correct: true, value: "article_300a" },
        { key: "D", text: t`still a Fundamental Right, under Article 31`, correct: false, misconceptionId: "C01-M15", value: "still_fundamental" },
      ],
      solution: {
        steps: [
          t`The 44th Amendment (1978) removed Articles 19(1)(f) and 31 from Part III.`,
          t`Article 300A now says no person shall be deprived of property save by authority of law.`,
          t`So it is a constitutional right outside Part III, not a Fundamental Right and not a Directive Principle.`,
        ],
      },
    },
  ],
};
