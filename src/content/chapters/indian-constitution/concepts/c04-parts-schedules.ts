import type { Concept } from "../../../types.ts";
import * as F from "../figures.ts";

const t = String.raw;

export const c04: Concept = {
  id: "C04",
  status: "approved",
  hook: {
    prompt: t`Today's Constitution has an Article 21A and a Part IXA, but no Part VII. Why the letters, and where did Part VII go?`,
    reveal: t`An amendment that inserts a new provision usually gives it a letter, so the old numbers, cited for decades, stay the same. Part VII dealt with the old “Part B” States; the 7th Amendment (1956) repealed it and left its number empty.`,
  },
  explanation: {
    intuition: [
      t`The Constitution is a long document, so it is grouped like a book.`,
      t`An **article** is one numbered provision of it, such as Article 1 or Article 343.`,
      t`A **Part** is a group of articles on one subject, numbered in Roman numerals: Part III holds the Fundamental Rights.`,
      t`A **Schedule** is a list or table at the end, which an article refers to for the details.`,
      t`In 1950 the Constitution had 395 articles in 22 Parts, and 8 Schedules.`,
      t`Amendments have added articles, Parts and Schedules since; there are now 12 Schedules.`,
    ],
    figure: F.constitutionBook,
    formal: [
      {
        title: "Parts I to IV",
        figure: F.partsOneToFour,
        points: [
          t`Part I, the Union and its territory, opens with Article 1: “India, that is Bharat, shall be a Union of States”.`,
          t`Ambedkar explained the word “Union”: the States did not form India by an agreement, so no State has a right to secede.`,
          t`Part II deals with **citizenship**: who was a citizen when the Constitution began, and Parliament's power to make citizenship law.`,
          t`Part III holds the **Fundamental Rights**, which courts enforce; in it, Article 17 abolishes untouchability.`,
          t`Article 32, also in Part III, gives the right to move the Supreme Court to enforce these rights.`,
          t`Part IV holds the **Directive Principles of State Policy**: goals for the State that no court enforces.`,
        ],
      },
      {
        title: "Parts IVA to XX",
        figure: F.partsIVAtoXX,
        points: [
          t`Part IVA, the **Fundamental Duties** (Article 51A), was added by the 42nd Amendment (1976).`,
          t`Part V is the Union (the President, Parliament, the Supreme Court); Part VI is the States.`,
          t`Part IX is the **Panchayats** (rural local bodies), and Part IXA the **Municipalities** (town bodies).`,
          t`The 73rd and 74th Amendments (1992) added Parts IX and IXA.`,
          t`Part XVIII holds the **emergency** provisions, Articles 352 to 360; a later concept teaches them.`,
          t`Part XX has one article, Article 368: Parliament's power to **amend** (formally change) the Constitution.`,
        ],
      },
      {
        title: "The First to Sixth Schedules",
        figure: F.schedulesOneToSix,
        points: [
          t`First Schedule: the names and territories of the States and Union Territories.`,
          t`Second Schedule: the salaries and allowances of the President, the Governors, judges and others.`,
          t`Third Schedule: the forms of **oaths** for ministers, MPs, MLAs and judges; the President's oath is in Article 60.`,
          t`Fourth Schedule: how many Rajya Sabha seats each State and Union Territory gets.`,
          t`Fifth Schedule: Scheduled Areas and Scheduled Tribes in States other than Assam, Meghalaya, Tripura and Mizoram.`,
          t`Sixth Schedule: the tribal areas of Assam, Meghalaya, Tripura and Mizoram, governed through autonomous district councils.`,
        ],
      },
      {
        title: "The Seventh Schedule's three Lists",
        figure: F.seventhScheduleLists,
        points: [
          t`Article 246 divides law-making powers by the three Lists of the Seventh Schedule.`,
          t`The **Union List**: subjects on which only Parliament makes laws, such as defence.`,
          t`The **State List**: subjects on which a State's legislature makes laws, such as police.`,
          t`The **Concurrent List**: subjects on which both may make laws, such as education since 1976.`,
        ],
      },
      {
        title: "Official language and languages",
        figure: F.officialLanguage,
        points: [
          t`Part XVII deals with the official language; it opens with Article 343.`,
          t`Article 343: the official language of the Union shall be Hindi in Devanagari script.`,
          t`The Constitution names no national language.`,
          t`English stayed in official use for 15 years under Article 343, and since then by a law of Parliament.`,
          t`The Eighth Schedule lists languages: 14 in 1950, and 22 since the 92nd Amendment (2003).`,
          t`Being in the Eighth Schedule does not make a language an official language of the Union.`,
        ],
      },
      {
        title: "Schedules added: 8 became 12",
        figure: F.schedulesAdded,
        points: [
          t`Ninth Schedule: added by the 1st Amendment (1951) to protect land-reform laws from challenge under the Fundamental Rights.`,
          t`Since I.R. Coelho (2007), laws added after 24 April 1973 can still be reviewed against the basic structure.`,
          t`Tenth Schedule: the **anti-defection** law, added by the 52nd Amendment (1985).`,
          t`**Defection** includes a member voluntarily giving up their party, or voting or abstaining against its direction without its leave.`,
          t`Eleventh Schedule: 29 subjects a State may hand to its panchayats, such as drinking water (73rd Amendment, 1992).`,
          t`Twelfth Schedule: 18 subjects for the municipalities, such as town planning (74th Amendment, 1992).`,
        ],
      },
    ],
    worked: {
      figure: F.whereToLook,
      prompt: t`Where in the Constitution would you look for: (a) a State's number of Rajya Sabha seats; (b) the oath a new Supreme Court judge takes; (c) the rules for a national emergency?`,
      steps: [
        t`(a) Rajya Sabha seats for each State and Union Territory are set out in the Fourth Schedule.`,
        t`(b) The forms of oaths for judges, ministers and members are in the Third Schedule.`,
        t`(c) Emergencies are a group of articles, so they sit in a Part: Part XVIII.`,
        t`A national emergency is proclaimed under Article 352, the first article of Part XVIII.`,
      ],
      answer: t`(a) the Fourth Schedule; (b) the Third Schedule; (c) Part XVIII, starting with Article 352.`,
    },
    visualSpec: t`A bookshelf of the Constitution: tapping a Part opens its articles, and tapping a Schedule opens its list, with the year each was added.`,
  },
  misconceptions: [
    {
      id: "C04-M1",
      mistake: "Swaps Part III and Part IV: puts the Directive Principles in Part III and the Fundamental Rights in Part IV.",
      remediation: "Part III holds the Fundamental Rights (Articles 12 to 35), which courts enforce. Part IV holds the Directive Principles (Articles 36 to 51), which no court enforces.",
      fallback: { kind: "none" },
    },
    {
      id: "C04-M2",
      mistake: "Takes the Ninth Schedule for the anti-defection law, mixing it with the Tenth.",
      remediation: "The Tenth Schedule, added by the 52nd Amendment (1985), holds the anti-defection law. The Ninth, added in 1951, protects laws placed in it, mostly land-reform laws.",
      fallback: { kind: "none" },
    },
    {
      id: "C04-M3",
      mistake: "Swaps the Fifth and Sixth Schedules: puts the tribal areas of Assam, Meghalaya, Tripura and Mizoram under the Fifth.",
      remediation: "The Sixth Schedule covers the tribal areas of Assam, Meghalaya, Tripura and Mizoram. The Fifth covers Scheduled Areas in the other States, such as Odisha and Jharkhand.",
      fallback: { kind: "none" },
    },
    {
      id: "C04-M4",
      mistake: "Thinks the Constitution makes Hindi the national language of India.",
      remediation: "Article 343 makes Hindi in Devanagari script the official language of the Union. The Constitution names no national language.",
      fallback: { kind: "none" },
    },
    {
      id: "C04-M5",
      mistake: "Swaps the panchayats and the municipalities: Part IX and the Eleventh Schedule for towns, Part IXA and the Twelfth for villages.",
      remediation: "Part IX and the Eleventh Schedule (29 subjects) are for the panchayats. Part IXA and the Twelfth Schedule (18 subjects) are for the municipalities.",
      fallback: { kind: "none" },
    },
    {
      id: "C04-M6",
      mistake: "Swaps the First and Seventh Schedules: thinks the First holds the lists of subjects and the Seventh names the States.",
      remediation: "The First Schedule names the States and Union Territories. The Seventh holds the Union, State and Concurrent Lists of law-making subjects.",
      fallback: { kind: "none" },
    },
    {
      id: "C04-M7",
      mistake: "Takes today's Schedules and lists for those of 1950.",
      remediation: "In 1950 there were 8 Schedules, and 14 languages in the Eighth. Amendments added the Ninth to Twelfth Schedules and 8 more languages.",
      fallback: { kind: "none" },
    },
    {
      id: "C04-M8",
      mistake: "Mixes Part XVIII, the emergency provisions, with Part XX, amendment of the Constitution.",
      remediation: "Part XVIII holds the emergency provisions (Articles 352 to 360). Part XX has Article 368, Parliament's power to amend the Constitution.",
      fallback: { kind: "none" },
    },
    {
      id: "C04-M9",
      mistake: "Thinks Article 1 calls India a “Federation of States”, since India has a federal system.",
      remediation: "Article 1 says “India, that is Bharat, shall be a Union of States”. As Ambedkar explained, the States did not join by agreement, so none has a right to secede.",
      fallback: { kind: "none" },
    },
    {
      id: "C04-M10",
      mistake: "Thinks every language in the Eighth Schedule is an official language of the Union.",
      remediation: "The Eighth Schedule lists 22 languages. The Union's official language is Hindi in Devanagari script (Article 343), with English continued by law.",
      fallback: { kind: "none" },
    },
  ],
  items: [
    {
      id: "C04-Q1",
      source: { kind: "pyqvault-practice", ref: "nda/fundamental-rights-dpsp-and-local-governance/2019 Sep ec4bc87c" },
      stem: t`Which one of the following pairs of a Schedule of the Constitution and its subject is **not** correctly matched?`,
      verify: { kind: "value", inputs: {  }, params: { q: "sched_not" } },
      options: [
        { key: "A", text: t`Twelfth Schedule: the 18 subjects that may be given to the municipalities`, correct: false, misconceptionId: "C04-M5", value: "twelfth_towns" },
        { key: "B", text: t`First Schedule: the names and territories of the States and Union Territories`, correct: false, misconceptionId: "C04-M6", value: "first_states" },
        { key: "C", text: t`Fifth Schedule: the tribal areas of Assam, Meghalaya, Tripura and Mizoram`, correct: true, value: "fifth_ne" },
        { key: "D", text: t`Tenth Schedule: disqualification of members of a House on grounds of defection`, correct: false, misconceptionId: "C04-M2", value: "tenth_defection" },
      ],
      solution: {
        steps: [
          t`The Fifth Schedule covers Scheduled Areas in States other than Assam, Meghalaya, Tripura and Mizoram.`,
          t`The tribal areas of those four States come under the Sixth Schedule, so that pair is wrong.`,
          t`The other three pairs are right: the First names the States, the Tenth deals with defection, the Twelfth lists 18 municipal subjects.`,
        ],
      },
    },
    {
      id: "C04-Q2",
      source: { kind: "pyqvault-practice", ref: "nda/indian-constitution-making-foundation-and-amendments/practice fa0fb166" },
      stem: t`Which one of the following statements about languages in the Constitution of India is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "language" } },
      options: [
        { key: "A", text: t`The Constitution declares Hindi to be the national language of India.`, correct: false, misconceptionId: "C04-M4", value: "national_language" },
        { key: "B", text: t`The Eighth Schedule has listed the same 22 languages ever since 1950.`, correct: false, misconceptionId: "C04-M7", value: "langs_22_1950" },
        { key: "C", text: t`Every language in the Eighth Schedule is an official language of the Union.`, correct: false, misconceptionId: "C04-M10", value: "eighth_official" },
        { key: "D", text: t`Under Article 343, Hindi in Devanagari script is the Union's official language.`, correct: true, value: "art343_official" },
      ],
      solution: {
        steps: [
          t`Article 343: the official language of the Union shall be Hindi in Devanagari script.`,
          t`The Constitution names no national language, and the Eighth Schedule's languages are not all official languages of the Union.`,
          t`The Eighth Schedule had 14 languages in 1950; amendments raised them to 22.`,
        ],
      },
    },
    {
      id: "C04-Q3",
      source: { kind: "pyqvault-practice", ref: "nda/indian-constitution-making-foundation-and-amendments/2026 Sep c14dcbd2" },
      stem: t`Which one of the following Parts of the Constitution of India is correctly matched with its subject?`,
      verify: { kind: "value", inputs: {  }, params: { q: "part_match" } },
      options: [
        { key: "A", text: t`Part IX: the Municipalities`, correct: false, misconceptionId: "C04-M5", value: "part9_towns" },
        { key: "B", text: t`Part XVIII: Amendment of the Constitution`, correct: false, misconceptionId: "C04-M8", value: "part18_amend" },
        { key: "C", text: t`Part II: Citizenship`, correct: true, value: "part2_citizenship" },
        { key: "D", text: t`Part III: the Directive Principles of State Policy`, correct: false, misconceptionId: "C04-M1", value: "part3_dpsp" },
      ],
      solution: {
        steps: [
          t`Part II deals with citizenship.`,
          t`The Directive Principles are in Part IV, and the Municipalities in Part IXA.`,
          t`Amendment of the Constitution is Part XX (Article 368); Part XVIII holds the emergency provisions.`,
        ],
      },
    },
    {
      id: "C04-Q4",
      source: { kind: "pyqvault-practice", ref: "nda/indian-constitution-making-foundation-and-amendments/2024 Sep f9595335" },
      stem: t`Which one of the following statements about the Schedules of the Constitution of India is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "sched_stmt" } },
      options: [
        { key: "A", text: t`The Ninth Schedule holds the law on disqualification for defection.`, correct: false, misconceptionId: "C04-M2", value: "ninth_defection" },
        { key: "B", text: t`The Eleventh Schedule lists the subjects of the municipalities.`, correct: false, misconceptionId: "C04-M5", value: "eleventh_towns" },
        { key: "C", text: t`All 12 of today's Schedules were in it when it came into force in 1950.`, correct: false, misconceptionId: "C04-M7", value: "twelve_in_1950" },
        { key: "D", text: t`It had 8 Schedules in 1950; amendments have since added four more.`, correct: true, value: "eight_in_1950" },
      ],
      solution: {
        steps: [
          t`The Constitution came into force in 1950 with 8 Schedules.`,
          t`The Ninth (1951), Tenth (1985), Eleventh and Twelfth (1992) were added later: four in all.`,
          t`Defection is in the Tenth Schedule, and the Eleventh lists the panchayats' subjects.`,
        ],
      },
    },
    {
      id: "C04-Q5",
      source: { kind: "authored" },
      stem: t`Which one of the following articles of the Constitution of India is correctly matched with what it provides?`,
      verify: { kind: "value", inputs: {  }, params: { q: "art_match" } },
      options: [
        { key: "A", text: t`Article 1: India as a Federation of States`, correct: false, misconceptionId: "C04-M9", value: "art1_federation" },
        { key: "B", text: t`Article 17: the abolition of untouchability`, correct: true, value: "art17_untouch" },
        { key: "C", text: t`Article 343: Hindi as the national language`, correct: false, misconceptionId: "C04-M4", value: "art343_national" },
        { key: "D", text: t`Article 368: the Proclamation of Emergency`, correct: false, misconceptionId: "C04-M8", value: "art368_emergency" },
      ],
      solution: {
        steps: [
          t`Article 17 abolishes untouchability and forbids its practice in any form.`,
          t`Article 1 calls India a Union of States; Article 343 makes Hindi the Union's official language, not a national language.`,
          t`Article 368 is the power to amend; the Proclamation of Emergency is under Article 352.`,
        ],
      },
    },
    {
      id: "C04-Q6",
      source: { kind: "pyqvault-practice", ref: "nda/indian-constitution-making-foundation-and-amendments/practice 86882b94" },
      stem: t`Which one of the following statements about the Constitution of India is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "mixed" } },
      options: [
        { key: "A", text: t`The Seventh Schedule divides law-making subjects into the Union, State and Concurrent Lists.`, correct: true, value: "seventh_lists" },
        { key: "B", text: t`Part III holds the Directive Principles, and Part IV holds the Fundamental Rights.`, correct: false, misconceptionId: "C04-M1", value: "parts_swapped" },
        { key: "C", text: t`The Sixth Schedule covers the Scheduled Areas of States such as Odisha and Jharkhand.`, correct: false, misconceptionId: "C04-M3", value: "sixth_odisha" },
        { key: "D", text: t`Article 1 describes India as a “Federation of States”, the word the framers chose.`, correct: false, misconceptionId: "C04-M9", value: "federation_stmt" },
      ],
      solution: {
        steps: [
          t`The Seventh Schedule holds the Union, State and Concurrent Lists, so that statement is correct.`,
          t`Part III holds the Fundamental Rights and Part IV the Directive Principles.`,
          t`Article 1 says “Union of States”, and the Sixth Schedule covers tribal areas in Assam, Meghalaya, Tripura and Mizoram alone.`,
        ],
      },
    },
  ],
};
