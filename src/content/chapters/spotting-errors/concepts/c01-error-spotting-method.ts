import type { Concept } from "../../../types.ts";

const t = String.raw;

export const c01: Concept = {
  id: "C01",
  status: "approved",
  hook: {
    prompt: t`An NDA paper gave: *(a) The owner (b) as well as his servants (c) is honest. (d) No error*. Many students mark (c), since the servants are many. Are they right?`,
    reveal: t`No: the answer is No error. The subject is *the owner*; *as well as his servants* only adds to it and does not change the verb. One owner, so *is*.`,
  },
  explanation: {
    intuition: [
      t`In a **spotting-errors** question, a sentence is cut into parts and you find the part with a mistake.`,
      t`An **error** here is a word or phrase that breaks a rule of standard written English.`,
      t`Most errors break the same few rules: agreement, tense, articles, pronouns, prepositions and word choice.`,
      t`So do not hunt by feel: run one short checklist on every part.`,
      t`A part can sound odd and still be right; a part can sound smooth and still be wrong.`,
      t`Choose No error only when every part has passed every check.`,
    ],
    formal: [
      {
        title: "NDA's format",
        points: [
          t`The paper prints a sentence in three parts, (a), (b) and (c), and adds (d) No error.`,
          t`At most one part has an error; if no part has one, the answer is (d).`,
          t`You only mark the part; you need not write the correction.`,
          t`The error may be a wrong word, a missing word or an extra word inside that part.`,
          t`The 2026 April paper split each sentence into four parts, (a) to (d), with no No error option; then one part must be wrong.`,
          t`A wrong answer costs marks, so check every part before you mark one.`,
        ],
      },
      {
        title: "Step 1: read the whole sentence",
        points: [
          t`Read the sentence once, start to end, before you judge any part.`,
          t`Ask what it says and when it happens: note time words such as *yesterday*, *since*, *ago* and *now*.`,
          t`Many errors join two parts: a subject in (a) and its verb in (b), or *ago* in (b) and its verb in (a).`,
          t`So never judge a part alone: a part that reads well alone may clash with the rest.`,
        ],
      },
      {
        title: "Step 2: subject and verb",
        points: [
          t`Find each verb, then ask who or what does it: that word is the verb's **subject**.`,
          t`Set aside phrases that hang on the subject: *of the boys* after *each* or *one*, *as well as his servants*, *with her pupils*.`,
          t`But after *most*, *all*, *some*, *half* or *a lot*, the noun after *of* sets the verb: *most of the boys are*.`,
          t`*The list of names has been put up*: the subject is *list*, so *has*.`,
          t`Then check the verb's tense against the time words you noted.`,
          t`Word-choice and preposition errors are the most common, then tense and agreement; later lessons drill each.`,
        ],
      },
      {
        title: "Checklist: verbs, articles, pronouns",
        points: [
          t`Run the checks on each part in turn: (a), then (b), then (c).`,
          t`**Agreement**: does each verb agree with its own subject? *The news is*; *each of the boys has*.`,
          t`**Tense**: does the verb fit the time word? *Since 2020* takes the present perfect, *has lived*; *two days ago* takes *left*.`,
          t`**Article**: is *a*, *an* or *the* missing or extra? *A great deal*, *the ninth floor*, *the Ganga*.`,
          t`**Pronoun**: is its form right for its job, and does it match its noun? *Between you and me*; *one's duty*.`,
        ],
      },
      {
        title: "Checklist: words and structure",
        points: [
          t`**Preposition**: the word after a verb or adjective: *senior to*, *commented on*, *married to*; no *about* after *discuss*.`,
          t`**Word choice**: the right word for the sense: *he founded a school*, not *found*; *fewer books*, *less water*.`,
          t`**Redundancy**: an extra word that repeats the sense: *return back*, *repeat again*.`,
          t`**Comparison**: picking from two takes the comparative, from more than two the superlative: *the taller of the two*, *the tallest of all*.`,
          t`**Parallelism**: items joined by *and* take the same form: *reading, writing and painting*, not *to paint*.`,
          t`The Grammar chapter teaches each rule; here you need to know which check to run.`,
        ],
      },
      {
        title: "Mark the faulty word's part",
        points: [
          t`When two parts clash, ask which word breaks a rule, and mark the part that holds it.`,
          t`The word that sets the rule is usually right: the subject, a time word, a word such as *senior*.`,
          t`*The list of names have been put up*: *list* is right; *have* breaks agreement, so mark the verb's part.`,
          t`*He has met her yesterday*: *yesterday* is a fact; *has met* breaks the tense rule, so mark it.`,
          t`*I prefer tea than coffee*: *prefer* is right; *than* should be *to*, so mark the part with *than*.`,
        ],
      },
      {
        title: "When to choose No error",
        points: [
          t`Choose No error only after every part has passed every check on the list.`,
          t`A correct sentence can look wrong: test it against the rules, not against its look.`,
          t`*The news is good*: *news* is uncountable, so it takes *is*.`,
          t`*Each of the boys has a bat*: *each* is the subject, so *has*; *boys* sits in the of-phrase.`,
          t`*None of them is ready* and *none of them are ready* are both correct (the singular is more formal); a paper should not test it.`,
        ],
      },
      {
        title: "Traps: right but odd-looking",
        points: [
          t`A formal or old-fashioned part is not wrong for that: *whom*, *in my younger days*, *at a stretch*.`,
          t`Informal is not wrong either: *He got a lot of help* is plain, correct English.`,
          t`Ending with a preposition is allowed: *Which room are you staying in?* is correct.`,
          t`*Since* with the simple past marks the starting point: *I have lived here since I was ten*.`,
          t`*One of* and *each of* take a plural noun: *one of my friends*, *each of the boys*.`,
          t`If a part looks odd, name the rule it breaks; if you cannot name one, it is probably right.`,
        ],
      },
    ],
    worked: {
      prompt: t`Find the error, if any: (a) The cadets were told (b) to return back to the camp (c) before it got dark. (d) No error`,
      steps: [
        t`Read it whole: the cadets were told to come to the camp before dark. The time is the past.`,
        t`Subject and verb: *the cadets were told*, plural with plural. *Got dark* fits the past time too.`,
        t`Checklist on (a): agreement and tense pass. On (b): *return* already means go back, so *back* is extra.`,
        t`On (c): *before it got dark* passes the tense check. Only (b) fails a check.`,
      ],
      answer: t`(b): the cadets were told to return to the camp before it got dark.`,
    },
    visualSpec: t`A sentence in three tiles: tap a tile to run each check on it in turn, with a tick or a cross, and a link drawn from each verb to its subject.`,
  },
  misconceptions: [
    {
      id: "C01-M1",
      mistake: "Judges a part by how it sounds: marks a correct part because it sounds formal, old-fashioned or informal (in which, far from being, till).",
      remediation: "Sounding odd is not an error. Name the rule the part breaks; if no check on the list fails, the part is right.",
      fallback: { kind: "none" },
    },
    {
      id: "C01-M2",
      mistake: "Makes a verb agree with a noun that is not its subject, such as the noun in an of-phrase (the quality of the mangoes have; one of my friends are).",
      remediation: "Find the verb's subject first. After *each of*, *one of* or *the quality of*, set the of-phrase aside: the quality of the mangoes has; one of my friends is.",
      fallback: { kind: "ext", topic: "subject-verb agreement" },
    },
    {
      id: "C01-M3",
      mistake: "Reads only for sense: when the meaning is clear, chooses No error and misses a missing, extra or wrong small word (commented for commented on, has left with ago, senior than).",
      remediation: "A clear meaning is not enough. Run every check on every part, and choose No error only when all of them pass.",
      fallback: { kind: "none" },
    },
    {
      id: "C01-M4",
      mistake: "Treats a singular subject that seems to mean many as plural: physics, the news, each of us.",
      remediation: "Physics, the news and each take a singular verb: physics is, the news is, each of us holds.",
      fallback: { kind: "ext", topic: "subject-verb agreement" },
    },
    {
      id: "C01-M5",
      mistake: "Marks the part that holds the word setting the rule (the subject, a time word such as ago, a word such as senior) instead of the part with the faulty word.",
      remediation: "The word that sets the rule is usually right. Mark the part with the word that breaks it: the verb, its tense or the preposition.",
      fallback: { kind: "none" },
    },
    {
      id: "C01-M6",
      mistake: "Thinks the clause after since must be in the present perfect too (since the store has opened, since he has been in Class 9).",
      remediation: "After *since*, use the simple past for a starting point: *I have lived here since I was ten*. The present perfect goes in the main clause.",
      fallback: { kind: "ext", topic: "tenses with since and for" },
    },
    {
      id: "C01-M7",
      mistake: "Thinks one of and each of take a singular noun (one of my friend).",
      remediation: "One of and each of pick one from a group, so the noun is plural: one of my friends, each of the boys. The verb stays singular.",
      fallback: { kind: "ext", topic: "subject-verb agreement" },
    },
    {
      id: "C01-M8",
      mistake: "Believes a sentence must not end with a preposition, so marks whom the colonel was speaking to as wrong.",
      remediation: "Ending with a preposition is correct English: *Which room are you staying in?* In *the cadet whom the colonel was speaking to*, *whom* is right as the object of *to*.",
      fallback: { kind: "ext", topic: "prepositions" },
    },
    {
      id: "C01-M9",
      mistake: "Thinks discuss needs a preposition (discuss about), so marks his conduct was discussed as wrong.",
      remediation: "Discuss takes a direct object with no about: we discussed the plan; the plan was discussed. Comment, by contrast, needs on.",
      fallback: { kind: "ext", topic: "prepositions" },
    },
  ],
  items: [
    {
      id: "C01-Q1",
      source: { kind: "authored" },
      stem: t`Find the part of the sentence that has an error. If there is none, choose No error. (a) The quality of the mangoes sold here (b) have improved a great deal (c) since the new cold store opened.`,
      verify: { kind: "value", inputs: {  }, params: { q: "mangoes" } },
      options: [
        { key: "A", text: t`(a) The quality of the mangoes sold here`, correct: false, misconceptionId: "C01-M5", value: "part_a" },
        { key: "B", text: t`(b) have improved a great deal`, correct: true, value: "part_b" },
        { key: "C", text: t`(c) since the new cold store opened.`, correct: false, misconceptionId: "C01-M6", value: "part_c" },
        { key: "D", text: t`No error`, correct: false, misconceptionId: "C01-M2", value: "no_error" },
      ],
      solution: {
        steps: [
          t`Subject and verb: what improved? The quality, not the mangoes, so the verb must be *has improved*.`,
          t`*Of the mangoes sold here* only describes the quality, so that part is right; the verb's part is wrong.`,
          t`*Since the new cold store opened* is right: *since* takes the simple past for the starting point.`,
        ],
      },
    },
    {
      id: "C01-Q2",
      source: { kind: "authored" },
      stem: t`Find the part of the sentence that has an error. If there is none, choose No error. (a) Physics is the subject (b) in which Kabir has done best (c) since he was in Class 9.`,
      verify: { kind: "value", inputs: {  }, params: { q: "physics" } },
      options: [
        { key: "A", text: t`(a) Physics is the subject`, correct: false, misconceptionId: "C01-M4", value: "part_a" },
        { key: "B", text: t`(b) in which Kabir has done best`, correct: false, misconceptionId: "C01-M1", value: "part_b" },
        { key: "C", text: t`(c) since he was in Class 9.`, correct: false, misconceptionId: "C01-M6", value: "part_c" },
        { key: "D", text: t`No error`, correct: true, value: "no_error" },
      ],
      solution: {
        steps: [
          t`*Physics* is one subject, so *physics is* is right.`,
          t`*Has done best* fits *since*, and *since he was in Class 9* gives the starting point in the simple past.`,
          t`*In which* is formal but correct. Every part passes, so there is no error.`,
        ],
      },
    },
    {
      id: "C01-Q3",
      source: { kind: "authored" },
      stem: t`Find the part of the sentence that has an error. If there is none, choose No error. (a) One of my friends from Pune (b) is the cadet (c) whom the colonel was speaking to.`,
      verify: { kind: "value", inputs: {  }, params: { q: "friends" } },
      options: [
        { key: "A", text: t`(a) One of my friends from Pune`, correct: false, misconceptionId: "C01-M7", value: "part_a" },
        { key: "B", text: t`(b) is the cadet`, correct: false, misconceptionId: "C01-M2", value: "part_b" },
        { key: "C", text: t`(c) whom the colonel was speaking to.`, correct: false, misconceptionId: "C01-M8", value: "part_c" },
        { key: "D", text: t`No error`, correct: true, value: "no_error" },
      ],
      solution: {
        steps: [
          t`*One of* takes a plural noun, *my friends*, and the subject *one* takes *is*.`,
          t`*Whom* is the object of *to*, and a sentence may end with a preposition.`,
          t`Every part passes every check, so there is no error.`,
        ],
      },
    },
    {
      id: "C01-Q4",
      source: { kind: "authored" },
      stem: t`Find the part of the sentence that has an error. If there is none, choose No error. (a) The train to Pune has left (b) an hour ago, (c) and the next one is not due till noon.`,
      verify: { kind: "value", inputs: {  }, params: { q: "train" } },
      options: [
        { key: "A", text: t`(a) The train to Pune has left`, correct: true, value: "part_a" },
        { key: "B", text: t`(b) an hour ago,`, correct: false, misconceptionId: "C01-M5", value: "part_b" },
        { key: "C", text: t`(c) and the next one is not due till noon.`, correct: false, misconceptionId: "C01-M1", value: "part_c" },
        { key: "D", text: t`No error`, correct: false, misconceptionId: "C01-M3", value: "no_error" },
      ],
      solution: {
        steps: [
          t`The time word *an hour ago* names a finished past time, so it takes the simple past.`,
          t`So *has left* breaks the tense rule: the train to Pune left an hour ago.`,
          t`*Till* is as correct as *until*, so the rest of the sentence is right.`,
        ],
      },
    },
    {
      id: "C01-Q5",
      source: { kind: "pyqvault-practice", ref: "nda/spotting-errors/2017 Apr 81b0d535" },
      stem: t`Find the part of the sentence that has an error. If there is none, choose No error. (a) Far from being appreciated, (b) his conduct was discussed (c) and sharply commented.`,
      verify: { kind: "value", inputs: {  }, params: { q: "commented" } },
      options: [
        { key: "A", text: t`(a) Far from being appreciated,`, correct: false, misconceptionId: "C01-M1", value: "part_a" },
        { key: "B", text: t`(b) his conduct was discussed`, correct: false, misconceptionId: "C01-M9", value: "part_b" },
        { key: "C", text: t`(c) and sharply commented.`, correct: true, value: "part_c" },
        { key: "D", text: t`No error`, correct: false, misconceptionId: "C01-M3", value: "no_error" },
      ],
      solution: {
        steps: [
          t`*Comment* needs *on* before its object: his conduct was sharply commented on.`,
          t`*Discuss* takes no preposition, so *was discussed* is right.`,
          t`*Far from being appreciated* is formal but correct. The error is in *and sharply commented*.`,
        ],
      },
    },
    {
      id: "C01-Q6",
      source: { kind: "authored" },
      stem: t`Find the part of the sentence that has an error. If there is none, choose No error. (a) Meera is senior (b) than me by two years, (c) but each of us holds the rank of captain.`,
      verify: { kind: "value", inputs: {  }, params: { q: "senior" } },
      options: [
        { key: "A", text: t`(a) Meera is senior`, correct: false, misconceptionId: "C01-M5", value: "part_a" },
        { key: "B", text: t`(b) than me by two years,`, correct: true, value: "part_b" },
        { key: "C", text: t`(c) but each of us holds the rank of captain.`, correct: false, misconceptionId: "C01-M4", value: "part_c" },
        { key: "D", text: t`No error`, correct: false, misconceptionId: "C01-M3", value: "no_error" },
      ],
      solution: {
        steps: [
          t`*Senior*, *junior* and *superior* take *to*, not *than*: senior to me by two years.`,
          t`*Senior* itself is right; the faulty word is *than*.`,
          t`*Each of us holds* is right: *each* is the subject and takes a singular verb.`,
        ],
      },
    },
  ],
};
