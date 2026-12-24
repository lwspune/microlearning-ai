import type { Concept } from "../../../types.ts";

const t = String.raw;

export const c04: Concept = {
  id: "C04",
  status: "approved",
  hook: {
    prompt: t`An NDA paper (2023) gave: *(a) I will watch film (b) if I finish the work (c) in time. (d) No error*. The meaning is clear, so many students mark No error. Are they right?`,
    reveal: t`No: the answer is (a). Stop at each noun and look at the word before it. *Film* is one countable thing with no a, the or my, so it needs one: *I will watch a film*. *The work* is a particular task, and *in time* is a set phrase.`,
  },
  explanation: {
    intuition: [
      t`Article and pronoun errors sit in small words, so a sentence with one still reads clearly.`,
      t`So reading for sense will not find them: scan the small words one at a time.`,
      t`**Noun scan**: stop at every noun and look at the word before it: a, an, the, my, much, or nothing.`,
      t`**Pronoun scan**: stop at every pronoun and ask two things: what is its job, and which noun does it stand for?`,
      t`The Grammar chapter teaches these rules; this lesson shows where the errors hide in NDA's parts.`,
      t`A few uses vary among careful writers; a paper should not test them, so look for a clear error first.`,
    ],
    formal: [
      {
        title: "Noun scan: a missing article",
        points: [
          t`A **singular countable noun** (one film, one chair) usually needs a, an, the, or a word such as my or this.`,
          t`So catch a bare singular noun first: *watch film*, *he is honest man*, *go for change of job*.`,
          t`Fix it with a for any one, the for a known one: *watch a film*; *reading the foreword of the book*.`,
          t`A **superlative** (most, best) or an ordinal (first, second) usually needs the: *one of the most widely spread habits*.`,
          t`But a post held by one person may stand bare after *elect*, *appoint* or *as*: *he was elected captain*.`,
        ],
      },
      {
        title: "Noun scan: an extra article",
        points: [
          t`An **uncountable** noun (weather, advice, luggage, furniture) takes no a or an in normal use: *in spite of bad weather*.`,
          t`Meals and games in general, and set phrases, take no article: *after lunch*, *play cricket*, *in time*, *by bus*.`,
          t`A place used for its purpose takes none: *go to school*, *go to college*; but *she went to the school to meet the principal*.`,
          t`A plural or abstract noun used in general takes none: *honesty pays*.`,
          t`The comes back for a particular one: *the honesty of this boy*, *the weather in Shimla today*.`,
        ],
      },
      {
        title: "A or an, and names",
        points: [
          t`A or an goes by the first **sound**, not the letter: *an hour*, *an honest man*, *a university*, *a one-day match*.`,
          t`Letters read out one by one go by their sound too: *an FIR* ('ef'), *an SP* ('es'), *a UN team* ('yoo').`,
          t`Rivers, seas, mountain ranges and deserts take the: *the Krishna*, *the Arabian Sea*, *the Himalayas*, *the Thar*.`,
          t`A single peak, lake, city, festival or national day usually takes none: *Mount Everest*, *Dal Lake*, *Nashik*, *on Diwali*, *on Republic Day*.`,
          t`Some names take the from their form: *the Red Fort*, *the Bay of Bengal*, *the USA*, *the Hindu*.`,
        ],
      },
      {
        title: "Pronoun scan: its job",
        points: [
          t`Subject forms: I, we, he, she, they, who. Object forms: me, us, him, her, them, whom.`,
          t`After a preposition (for, with, to, between), use the object form: *with Arjun and her*, *between you and me*.`,
          t`**Drop test** for a pair joined by and: drop the noun. *The coach praised Arjun and I* fails, since *praised I* is wrong.`,
          t`After *than* or *as* with a verb, use the subject form: *taller than he is*, *as fast as they run*.`,
          t`*Who* is the subject of its own verb; *whom* is an object: *the man whom we met*.`,
          t`Skip an inserted *we thought* or *I believe*: in *the boy who I believe is the best*, who is the subject of is.`,
        ],
      },
      {
        title: "Pronoun scan: its noun",
        points: [
          t`Find the noun each pronoun stands for and match its number: *bacteria reproduce on their own*.`,
          t`A possessive matches its owner, not the thing owned: Rekha's father is *her father*, not *his father*.`,
          t`*One* keeps to one, one's and oneself: *one should keep one's word*; switching to *your* is an error.`,
          t`*Its* is the possessive; *it's* means it is or it has: *the spirit of tolerance in its people* (NDA 2022).`,
          t`After *one of*, the pronoun is plural: *one of those selected*, not *one of that selected* (NDA 2022).`,
          t`A -self word does not stand in for I or me: *Kabir and I will speak*, not *Kabir and myself*.`,
        ],
      },
      {
        title: "Noun scan: quantifiers",
        points: [
          t`**Many** and **few** go with plural nouns; **much** and **little** with uncountable ones: *many books*, *much furniture*.`,
          t`**A few** means some; **few** alone means hardly any: *except for a few days each year, the stream is dry*.`,
          t`*A great many* takes a plural noun: *a great many people*; its a does not make it singular.`,
          t`*Each of* and *every one of* take a plural noun and a singular verb; there is no *every of*.`,
          t`Careful writing uses **fewer** with plurals and **less** with amounts: *fewer mistakes*, *less water*.`,
          t`*Either* and *neither* pick from two; for three or more, use *any* or *none*: *any of these three chapters*.`,
        ],
      },
      {
        title: "Variants: not the error",
        points: [
          t`Careful writers use some forms both ways, so a fair paper does not mark either as the error.`,
          t`*Everyone ... their*: modern grammars (Swan, Oxford, Cambridge) accept their; Wren and Martin want his or her.`,
          t`*None of them is* and *none of them are* are both correct; *is* is never wrong.`,
          t`*Each other* and *one another*: most writers drop the old rule, but *each other* for two and *one another* for more is never wrong.`,
          t`*Taller than me* is everyday English; *taller than I am* is the form every grammar accepts.`,
          t`NDA 2022 keyed *their* as the error in *Every person ... for their convictions*, so mark *their* only when no other part is wrong.`,
        ],
      },
    ],
    worked: {
      prompt: t`Find the error, if any: (a) The cadets of the band played (b) at an evening concert near the Gateway of India, (c) and the crowd cheered for Kavya and he. (d) No error`,
      steps: [
        t`Noun scan on (a): *cadets* and *band* each have the; no noun is bare and no article is extra.`,
        t`Noun scan on (b): *an evening*, since evening starts with a vowel sound; *the Gateway of India* is a name that takes the.`,
        t`Pronoun scan on (c): *he* follows the preposition *for*, so its job needs the object form.`,
        t`Drop test: *cheered for he* is wrong; *cheered for him* is right. Only (c) fails a check.`,
      ],
      answer: t`(c): the crowd cheered for Kavya and him.`,
    },
    visualSpec: t`A sentence in three tiles with each noun and pronoun lit in turn: a tap on a noun shows the word before it, and a tap on a pronoun draws a line to its noun.`,
  },
  misconceptions: [
    {
      id: "C04-M1",
      mistake: "Picks a or an by the first letter, not the first sound: accepts a MLA and a NCC officer, and finds an hour or a university wrong.",
      remediation: "A or an goes by the first sound: an hour, an honest man, an MLA ('em'), an NCC officer ('en'); but a university.",
      fallback: { kind: "ext", topic: "articles a and an" },
    },
    {
      id: "C04-M2",
      mistake: "Lets a singular countable noun stand with no article because the meaning is clear: watch film, become pilot, one of most widely spread.",
      remediation: "A singular countable noun needs a, the or another determiner: watch a film, become a pilot. A superlative needs the: one of the most.",
      fallback: { kind: "concept", id: "C01" },
    },
    {
      id: "C04-M3",
      mistake: "Thinks every noun needs an article: accepts a bad weather, and marks after breakfast, after dinner or go to bed as missing the.",
      remediation: "Uncountable nouns take no a or an, and meals, games and set phrases take no article: bad weather, after dinner, go to bed, in time.",
      fallback: { kind: "ext", topic: "articles: zero article" },
    },
    {
      id: "C04-M4",
      mistake: "Treats names by habit, not by rule: thinks a river needs no the (so the Godavari looks wrong), or adds the before a festival, a national day or a peak (the Republic Day, the Mount Everest).",
      remediation: "Rivers, seas, ranges and deserts take the: the Godavari, the Himalayas. A peak, lake, city or festival usually takes none: Mount Everest, on Republic Day.",
      fallback: { kind: "ext", topic: "the with names" },
    },
    {
      id: "C04-M5",
      mistake: "Picks a pronoun's form by sound, not by its job: keeps Meera and I as an object because and I sounds polite (trains Meera and I, between you and I).",
      remediation: "Use the drop test: drop the noun and try the pronoun alone. *Trains I* fails, so *trains Meera and me*; prepositions take me too.",
      fallback: { kind: "ext", topic: "pronoun case" },
    },
    {
      id: "C04-M6",
      mistake: "Thinks than always takes the object form, so marks than they do or than he is as wrong.",
      remediation: "When a verb follows, than takes the subject form: harder than they do, taller than he is.",
      fallback: { kind: "ext", topic: "pronoun case" },
    },
    {
      id: "C04-M7",
      mistake: "Uses whom as the formal form of who, even for the subject of its own verb, so marks who we thought was lost as wrong.",
      remediation: "Skip the inserted *we thought*: who was lost. Who is the subject of was, so who is right; whom is only for an object.",
      fallback: { kind: "ext", topic: "who and whom" },
    },
    {
      id: "C04-M8",
      mistake: "Matches a pronoun to the wrong noun: a possessive to the thing owned, as Hindi does (Anjali and his brother), or to the nearest noun instead of its own.",
      remediation: "Find the noun the pronoun stands for. A possessive matches its owner: Anjali and her brother; Priya and her brother's hostel.",
      fallback: { kind: "ext", topic: "pronoun agreement" },
    },
    {
      id: "C04-M9",
      mistake: "Uses a -self word in place of I or me, thinking it more polite: Ravi and myself have been chosen.",
      remediation: "A -self word points back to a doer in its own clause (Meena hurt herself) or adds stress (I did it myself); it never replaces I or me: Ravi and I.",
      fallback: { kind: "ext", topic: "reflexive pronouns" },
    },
    {
      id: "C04-M10",
      mistake: "Picks a quantifier by habit, not by its noun: accepts much rooms, wants many for much luggage, or marks a great many missions as wrong because a looks singular.",
      remediation: "Many and few go with plurals, much and little with uncountable nouns: many rooms, much luggage. A great many takes a plural: a great many missions.",
      fallback: { kind: "ext", topic: "quantifiers" },
    },
  ],
  items: [
    {
      id: "C04-Q1",
      source: { kind: "authored" },
      stem: t`Find the part of the sentence that has an error. If there is none, choose No error. (a) After breakfast, the cadets (b) waited for a MLA (c) on the bank of the Godavari.`,
      verify: { kind: "value", inputs: {  }, params: { q: "mla" } },
      options: [
        { key: "A", text: t`(a) After breakfast, the cadets`, correct: false, misconceptionId: "C04-M3", value: "part_a" },
        { key: "B", text: t`(b) waited for a MLA`, correct: true, value: "part_b" },
        { key: "C", text: t`(c) on the bank of the Godavari.`, correct: false, misconceptionId: "C04-M4", value: "part_c" },
        { key: "D", text: t`No error`, correct: false, misconceptionId: "C04-M1", value: "no_error" },
      ],
      solution: {
        steps: [
          t`*MLA* is read 'em-el-ay', which starts with a vowel sound, so it takes an: waited for an MLA.`,
          t`*After breakfast* is right: a meal named in general takes no article.`,
          t`*The Godavari* is right: rivers take the.`,
        ],
      },
    },
    {
      id: "C04-Q2",
      source: { kind: "authored" },
      stem: t`Find the part of the sentence that has an error. If there is none, choose No error. (a) Anjali hopes to become pilot (b) like her elder brother, (c) who has already flown a great many missions.`,
      verify: { kind: "value", inputs: {  }, params: { q: "pilot" } },
      options: [
        { key: "A", text: t`(a) Anjali hopes to become pilot`, correct: true, value: "part_a" },
        { key: "B", text: t`(b) like her elder brother,`, correct: false, misconceptionId: "C04-M8", value: "part_b" },
        { key: "C", text: t`(c) who has already flown a great many missions.`, correct: false, misconceptionId: "C04-M10", value: "part_c" },
        { key: "D", text: t`No error`, correct: false, misconceptionId: "C04-M2", value: "no_error" },
      ],
      solution: {
        steps: [
          t`*Pilot* is a singular countable noun with nothing before it, so it needs a: hopes to become a pilot.`,
          t`*Her elder brother* is right: her matches Anjali, the owner, not the brother.`,
          t`*A great many missions* is right: a great many takes a plural noun.`,
        ],
      },
    },
    {
      id: "C04-Q3",
      source: { kind: "authored" },
      stem: t`Find the part of the sentence that has an error. If there is none, choose No error. (a) Though the twins are older, Meera and I practise harder than they do, (b) so for an hour each evening (c) the coach trains only Meera and I.`,
      verify: { kind: "value", inputs: {  }, params: { q: "coach" } },
      options: [
        { key: "A", text: t`(a) Though the twins are older, Meera and I practise harder than they do,`, correct: false, misconceptionId: "C04-M6", value: "part_a" },
        { key: "B", text: t`(b) so for an hour each evening`, correct: false, misconceptionId: "C04-M1", value: "part_b" },
        { key: "C", text: t`(c) the coach trains only Meera and I.`, correct: true, value: "part_c" },
        { key: "D", text: t`No error`, correct: false, misconceptionId: "C04-M5", value: "no_error" },
      ],
      solution: {
        steps: [
          t`Drop test on the last part: *the coach trains I* is wrong, so the object form: trains only Meera and me.`,
          t`*Meera and I practise* is right: there the pair is the subject.`,
          t`*They* stands for the twins, and *than they do* has a verb after it, so the subject form is right; *an hour* fits the silent h.`,
        ],
      },
    },
    {
      id: "C04-Q4",
      source: { kind: "authored" },
      stem: t`Find the part of the sentence that has an error. If there is none, choose No error. (a) The cadet who we thought was lost (b) reached the camp after dinner (c) with much of the team's luggage.`,
      verify: { kind: "value", inputs: {  }, params: { q: "lost" } },
      options: [
        { key: "A", text: t`(a) The cadet who we thought was lost`, correct: false, misconceptionId: "C04-M7", value: "part_a" },
        { key: "B", text: t`(b) reached the camp after dinner`, correct: false, misconceptionId: "C04-M3", value: "part_b" },
        { key: "C", text: t`(c) with much of the team's luggage.`, correct: false, misconceptionId: "C04-M10", value: "part_c" },
        { key: "D", text: t`No error`, correct: true, value: "no_error" },
      ],
      solution: {
        steps: [
          t`Skip *we thought*: who was lost. *Who* is the subject of was, so it is right.`,
          t`*After dinner* is right: a meal named in general takes no article.`,
          t`*Luggage* is uncountable, so *much of the team's luggage* is right. Every part passes: no error.`,
        ],
      },
    },
    {
      id: "C04-Q5",
      source: { kind: "authored" },
      stem: t`Find the part of the sentence that has an error. If there is none, choose No error. (a) Ravi and myself (b) have been chosen by an NCC officer (c) to lead the parade on Republic Day.`,
      verify: { kind: "value", inputs: {  }, params: { q: "parade" } },
      options: [
        { key: "A", text: t`(a) Ravi and myself`, correct: true, value: "part_a" },
        { key: "B", text: t`(b) have been chosen by an NCC officer`, correct: false, misconceptionId: "C04-M1", value: "part_b" },
        { key: "C", text: t`(c) to lead the parade on Republic Day.`, correct: false, misconceptionId: "C04-M4", value: "part_c" },
        { key: "D", text: t`No error`, correct: false, misconceptionId: "C04-M9", value: "no_error" },
      ],
      solution: {
        steps: [
          t`A -self word does not stand in for I: Ravi and I have been chosen.`,
          t`*An NCC officer* is right: NCC starts with the sound 'en'.`,
          t`*On Republic Day* is right: a festival or national day takes no article.`,
        ],
      },
    },
    {
      id: "C04-Q6",
      source: { kind: "authored" },
      stem: t`Find the part of the sentence that has an error. If there is none, choose No error. (a) Priya says her brother's hostel (b) does not have much rooms, (c) so a few of the boys go to bed in the dining hall.`,
      verify: { kind: "value", inputs: {  }, params: { q: "rooms" } },
      options: [
        { key: "A", text: t`(a) Priya says her brother's hostel`, correct: false, misconceptionId: "C04-M8", value: "part_a" },
        { key: "B", text: t`(b) does not have much rooms,`, correct: true, value: "part_b" },
        { key: "C", text: t`(c) so a few of the boys go to bed in the dining hall.`, correct: false, misconceptionId: "C04-M3", value: "part_c" },
        { key: "D", text: t`No error`, correct: false, misconceptionId: "C04-M10", value: "no_error" },
      ],
      solution: {
        steps: [
          t`*Rooms* is a plural countable noun, so many, not much: does not have many rooms.`,
          t`*Her brother's hostel* is right: her matches Priya, the owner.`,
          t`*A few of the boys* means some boys, which fits; *go to bed* takes no article.`,
        ],
      },
    },
  ],
};
