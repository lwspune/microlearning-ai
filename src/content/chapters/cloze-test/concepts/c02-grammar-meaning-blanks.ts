import type { Concept } from "../../../types.ts";

const t = String.raw;

export const c02: Concept = {
  id: "C02",
  status: "approved",
  hook: {
    prompt: t`NDA 2024 (Apr) set a passage on climate: 'These gases are known as greenhouse gases because they trap heat and ____ air temperatures near the ground'. The options were raise, hike, rise and balance. Three of them are about going up. Which one fits, and what rules out each of the others?`,
    reveal: t`Raise. Grammar rules out rise: it takes no object (temperatures rise), but here 'air temperatures' follows as the object. Meaning rules out the other two: balance clashes with 'trap heat', and hike is used for prices, fares and taxes, not temperatures. One option fell to grammar, two to meaning.`,
  },
  explanation: {
    intuition: [
      t`Every blank in a cloze passage is settled by grammar, by meaning, or by both.`,
      t`In a **grammar blank**, only one option is correct English in that sentence; the others break a rule.`,
      t`In a **meaning blank**, all four options are correct English; only one says what the passage means.`,
      t`A grammar blank is usually settled by the words near the gap; a meaning blank needs the passage.`,
      t`Many blanks are **mixed**: grammar rules out some options, and meaning decides between the rest.`,
      t`So for each blank, first ask which kind it is; that tells you where to look.`,
    ],
    formal: [
      {
        title: "Tell the kinds apart",
        points: [
          t`The options often show the kind of blank before you read them closely.`,
          t`Four forms of one verb (go, goes, went, going) point to a grammar blank.`,
          t`So do four prepositions, such as at, in, on and for.`,
          t`Four connectors (but, so, because, although) are often a meaning blank: how the two ideas relate decides.`,
          t`Four words of one class with different senses, such as four nouns, point to a meaning blank.`,
          t`A set that mixes the two, such as an adjective among three nouns, is a mixed blank.`,
        ],
      },
      {
        title: "Grammar blanks: look next door",
        points: [
          t`Grammar blanks hold small words and word forms: articles, prepositions, verb forms and pronouns, and the grammar of connectors.`,
          t`Settle them by the words next to the blank, and by the word the blank hangs on.`,
          t`Before a noun, ask which article or form it takes; after a verb or noun, ask which preposition it takes.`,
          t`For a verb, find its **subject**, the doer, and the time words; the subject may sit several words back.`,
          t`Test each option against these neighbours; you rarely need the rest of the passage.`,
        ],
      },
      {
        title: "Articles and prepositions",
        points: [
          t`**A** comes before a consonant sound and **an** before a vowel sound: a university, a one-day match, an hour.`,
          t`**The** marks a thing the reader already knows: one just named, or the only one of its kind, such as the sun.`,
          t`NDA 2024 (Apr): 'the accumulation of gases and aerosols in ____ atmosphere' takes the, for the Earth's own atmosphere.`,
          t`A **preposition** is a small linking word, such as at, in, on, of or for; its partner word fixes it.`,
          t`Pairs to learn: depend on, independent of, proud of, in spite of; NDA 2024 (Apr) asked 'held ____ regular intervals': at.`,
          t`Sense alone often cannot choose a preposition, so learn each with its partner word.`,
        ],
      },
      {
        title: "Verb forms",
        points: [
          t`A verb agrees with its subject, not the nearest noun: 'The list of names is long'; after either/or and neither/nor, the nearer subject decides.`,
          t`Time words fix tense: 'yesterday' takes the past; 'since 2016', up to now, has or have (had in a past story).`,
          t`An **-ing** form cannot be the main verb on its own: 'prices rising' needs are, 'prices are rising'.`,
          t`An **object** is the noun or pronoun that receives the action; a **transitive** verb takes one, an intransitive verb takes none.`,
          t`Pairs to learn: raise prices, but prices rise; lay a cloth (laid), but lie down (lay, lain); reach Delhi, but arrive in Delhi.`,
          t`Voice: NDA 2024 (Sep) wrote 'they ____ for production, not resilience' of crops: are selected, since breeders choose them.`,
        ],
      },
      {
        title: "Connectors and pronouns",
        points: [
          t`A **connector** joins two ideas. What follows it fixes its grammar (a clause or a noun phrase).`,
          t`How the two ideas relate fixes its sense: although for a contrast, because for a reason.`,
          t`Although, though and because come before a **clause**, words with their own subject and verb; despite and because of before a noun phrase.`,
          t`A **pronoun** stands for a noun and must match it: this for one, these for more than one.`,
          t`Who is for people, which for things, and that for either, but not after a comma.`,
          t`NDA 2024 (Sep): 'a high-producing plant ____ lacks resistance to drought' takes that, for a thing.`,
        ],
      },
      {
        title: "Meaning blanks: read the passage",
        points: [
          t`In a meaning blank every option is correct English, so the sentence alone cannot choose.`,
          t`Settle it by the passage: its facts, its turns and its tone, as the cloze method does.`,
          t`NDA 2024 (Apr): 'acting like a greenhouse on the surface of the ____' offered crust, core, mantle and planet.`,
          t`All four are nouns, but the passage is about the climate of the whole Earth: the planet.`,
          t`A word's usual partner and its tone are meaning clues too: we keep a record, and an admiring passage praises.`,
        ],
      },
      {
        title: "Mixed sets: grammar, then meaning",
        points: [
          t`Step 1: put each option into the gap and strike out every one that breaks the grammar.`,
          t`Step 2: choose between the options left by meaning: the passage's facts, turns and tone.`,
          t`Grammar goes first because it is quick and sure; it often leaves only two options.`,
          t`NDA 2024 (Sep): 'resistance to parasites, ____ to adverse conditions' offered withdrawal, tolerance, adaptable and compliance.`,
          t`Grammar strikes adaptable, an adjective in a list of nouns; meaning picks tolerance over withdrawal and compliance (obeying).`,
          t`Two traps: settling a grammar blank by sense alone, and stopping a meaning blank once grammar is satisfied.`,
        ],
      },
    ],
    worked: {
      prompt: t`'The new library has changed our town. Every evening the seats in its reading room ____ within an hour, as students arrive to prepare for their exams.' Choose: (a) fills, (b) filling, (c) fill, (d) empty.`,
      steps: [
        t`Sort the options: three forms of fill and one other verb, so the blank is mixed. Grammar goes first.`,
        t`Grammar: the subject is 'the seats', plural, not 'reading room'; so 'fills' is out.`,
        t`'Filling' cannot be the main verb without 'are', so it is out too.`,
        t`Meaning: 'fill' and 'empty' are both correct English here, but students are arriving, so the seats fill.`,
        t`Check: 'Every evening the seats in its reading room fill within an hour.' It reads right.`,
      ],
      answer: t`(c) fill`,
    },
    visualSpec: t`A passage card whose blanks are tagged grammar, meaning or mixed: tapping an option strikes it out with the rule it breaks or the passage clue that rules out its sense.`,
  },
  misconceptions: [
    {
      id: "C02-M1",
      mistake: "Picks a verb by its sense without checking whether it takes an object: lies before the object 'it', reaches (in the sense 'arrive') with no place after it.",
      remediation: "A transitive verb takes an object (lay the baby down; in the sense 'arrive', reach the centre); an intransitive one takes none (lie down, arrive). Look at what follows the blank.",
      fallback: { kind: "ext", topic: "transitive and intransitive verbs" },
    },
    {
      id: "C02-M2",
      mistake: "Makes the verb agree with the nearest noun instead of its subject: are after 'the level of the water in the wells', arrive after 'a box of medicines'.",
      remediation: "Find the subject, the doer of the verb; it may sit several words back. 'The level of the water in the wells' is one level, so it takes is.",
      fallback: { kind: "ext", topic: "subject-verb agreement" },
    },
    {
      id: "C02-M3",
      mistake: "Changes or drops the preposition that the partner word takes: 'in spite the heat' for in spite of.",
      remediation: "Prepositions are fixed by their partner words: in spite of, depend on, proud of. Learn each preposition with its partner.",
      fallback: { kind: "ext", topic: "prepositions" },
    },
    {
      id: "C02-M4",
      mistake: "Picks a connector with the right sense but the wrong grammar for what follows: although before a noun phrase, as in 'although the heat'.",
      remediation: "Although and because come before a clause, with its own subject and verb; despite and because of come before a noun phrase. Look at what follows the blank.",
      fallback: { kind: "ext", topic: "conjunctions and connectors" },
    },
    {
      id: "C02-M5",
      mistake: "Picks a tense that clashes with the passage's time: was after 'Today', placed beside 'weighs' in a passage told in the present, arrived for what happens every Monday.",
      remediation: "Time words (today, every Monday, last year) and the tense of the verbs around the blank fix its tense. Match them.",
      fallback: { kind: "ext", topic: "tenses" },
    },
    {
      id: "C02-M6",
      mistake: "Takes the right word in the wrong form for the gap's job: being with no helping verb, the adjective vain after 'with', maintaining where 'and' joins it to 'gives'.",
      remediation: "Ask what job the gap does: a main verb, a noun after 'with', a verb in the same form as the one 'and' joins it to. Then take the form that does it.",
      fallback: { kind: "concept", id: "C01" },
    },
    {
      id: "C02-M7",
      mistake: "Stops at grammar: takes an option that fits the words beside the blank but whose sense the passage rules out: because of for a contrast, scorn after the farmers changed their minds, drops beside 'gently', loses for a careful nurse.",
      remediation: "Once grammar has struck out what it can, read the passage for the rest. The right option must agree with its facts, its turns and its tone.",
      fallback: { kind: "concept", id: "C01" },
    },
    {
      id: "C02-M8",
      mistake: "Takes a verb that does not go with its partner noun: does a record, where we keep a record.",
      remediation: "Many nouns take one verb by habit: keep a record, pay a visit, commit a crime. Check which verb the noun after the blank takes.",
      fallback: { kind: "concept", id: "C01" },
    },
    {
      id: "C02-M9",
      mistake: "Takes a word of the right sense but the wrong tone: vanity, which blames, for the farmers' admiring pride in their dams.",
      remediation: "Words of similar sense can praise or blame. Decide the passage's tone first, then take the word whose shade matches it.",
      fallback: { kind: "concept", id: "C01" },
    },
  ],
  items: [
    {
      id: "C02-Q1",
      source: { kind: "authored" },
      stem: t`Choose the option that best fills blank (1) in this passage. 'For years, the farmers of Kolwadi, a village near Satara, watched the monsoon rain run off their dry fields within days. In 2016 a few young farmers decided to build small stone dams across the village stream. The work began in May, the hottest month of the year. ____ (1) the heat, the volunteers worked all afternoon without a break. When the rains came, the dams held the water back, and it sank slowly into the ground. Today the level of the water in the wells ____ (2) much higher than it was ten years ago. The farmers who once laughed at the plan now speak of the dams with ____ (3).'`,
      verify: { kind: "value", inputs: {  }, params: { q: "heat" } },
      options: [
        { key: "A", text: t`Although`, correct: false, misconceptionId: "C02-M4", value: "although" },
        { key: "B", text: t`Despite`, correct: true, value: "despite" },
        { key: "C", text: t`In spite`, correct: false, misconceptionId: "C02-M3", value: "in_spite" },
        { key: "D", text: t`Because of`, correct: false, misconceptionId: "C02-M7", value: "because_of" },
      ],
      solution: {
        steps: [
          t`The blank comes before 'the heat', a noun phrase with no verb of its own, so grammar goes first.`,
          t`'Although' needs a clause after it, and 'in spite' needs 'of'; grammar strikes both.`,
          t`'Because of the heat' is correct English, but heat is no reason to work all afternoon without a break.`,
          t`The work went on against the heat, so the word is **Despite**.`,
        ],
      },
    },
    {
      id: "C02-Q2",
      source: { kind: "authored" },
      stem: t`Choose the option that best fills blank (2) in this passage. 'For years, the farmers of Kolwadi, a village near Satara, watched the monsoon rain run off their dry fields within days. In 2016 a few young farmers decided to build small stone dams across the village stream. The work began in May, the hottest month of the year. ____ (1) the heat, the volunteers worked all afternoon without a break. When the rains came, the dams held the water back, and it sank slowly into the ground. Today the level of the water in the wells ____ (2) much higher than it was ten years ago. The farmers who once laughed at the plan now speak of the dams with ____ (3).'`,
      verify: { kind: "value", inputs: {  }, params: { q: "level" } },
      options: [
        { key: "A", text: t`was`, correct: false, misconceptionId: "C02-M5", value: "was_" },
        { key: "B", text: t`is`, correct: true, value: "is_" },
        { key: "C", text: t`being`, correct: false, misconceptionId: "C02-M6", value: "being_" },
        { key: "D", text: t`are`, correct: false, misconceptionId: "C02-M2", value: "are_" },
      ],
      solution: {
        steps: [
          t`Four forms of one verb: a grammar blank. Find the subject: 'the level of the water in the wells'.`,
          t`The verb agrees with 'level', one level, not with 'wells'; so 'are' is out.`,
          t`'Today' sets the present, so 'was' is out; 'being' cannot be the main verb on its own.`,
          t`So the verb is **is**: 'Today the level ... is much higher than it was ten years ago.'`,
        ],
      },
    },
    {
      id: "C02-Q3",
      source: { kind: "authored" },
      stem: t`Choose the option that best fills blank (3) in this passage. 'For years, the farmers of Kolwadi, a village near Satara, watched the monsoon rain run off their dry fields within days. In 2016 a few young farmers decided to build small stone dams across the village stream. The work began in May, the hottest month of the year. ____ (1) the heat, the volunteers worked all afternoon without a break. When the rains came, the dams held the water back, and it sank slowly into the ground. Today the level of the water in the wells ____ (2) much higher than it was ten years ago. The farmers who once laughed at the plan now speak of the dams with ____ (3).'`,
      verify: { kind: "value", inputs: {  }, params: { q: "speak" } },
      options: [
        { key: "A", text: t`scorn`, correct: false, misconceptionId: "C02-M7", value: "scorn" },
        { key: "B", text: t`pride`, correct: true, value: "pride" },
        { key: "C", text: t`vanity`, correct: false, misconceptionId: "C02-M9", value: "vanity" },
        { key: "D", text: t`vain`, correct: false, misconceptionId: "C02-M6", value: "vain" },
      ],
      solution: {
        steps: [
          t`After 'with' the gap needs a noun, so 'vain', an adjective, is out.`,
          t`The other three are nouns, so meaning decides. The farmers 'once laughed', but 'now' turns that round; 'scorn' is the old view.`,
          t`'Vanity' is too much pride in oneself, and it blames; the passage admires the dams. So the word is **pride**.`,
        ],
      },
    },
    {
      id: "C02-Q4",
      source: { kind: "authored" },
      stem: t`Choose the option that best fills blank (1) in this passage. 'Every morning at the health centre in Wadgaon, a village near Nanded, Nurse Shalini Pawar opens the doors at eight. Most of her patients are farmers, so she sees them before they leave for the fields. She weighs each newborn baby and ____ (1) it gently on a warm blanket. A box of medicines ____ (2) every Monday from the district hospital. She gives the babies their vaccines and ____ (3) a careful record of each dose, so that no child misses one.'`,
      verify: { kind: "value", inputs: {  }, params: { q: "baby" } },
      options: [
        { key: "A", text: t`lays`, correct: true, value: "lays" },
        { key: "B", text: t`lies`, correct: false, misconceptionId: "C02-M1", value: "lies" },
        { key: "C", text: t`drops`, correct: false, misconceptionId: "C02-M7", value: "drops" },
        { key: "D", text: t`placed`, correct: false, misconceptionId: "C02-M5", value: "placed" },
      ],
      solution: {
        steps: [
          t`The gap has an object, 'it' (the baby), and the passage is told in the present, like 'weighs'.`,
          t`'Lies' takes no object, and 'placed' is past; grammar strikes both.`,
          t`'Drops' is correct English, but to drop is to let fall, which clashes with 'gently' and with a careful nurse. So the word is **lays**.`,
        ],
      },
    },
    {
      id: "C02-Q5",
      source: { kind: "authored" },
      stem: t`Choose the option that best fills blank (2) in this passage. 'Every morning at the health centre in Wadgaon, a village near Nanded, Nurse Shalini Pawar opens the doors at eight. Most of her patients are farmers, so she sees them before they leave for the fields. She weighs each newborn baby and ____ (1) it gently on a warm blanket. A box of medicines ____ (2) every Monday from the district hospital. She gives the babies their vaccines and ____ (3) a careful record of each dose, so that no child misses one.'`,
      verify: { kind: "value", inputs: {  }, params: { q: "box" } },
      options: [
        { key: "A", text: t`reaches`, correct: false, misconceptionId: "C02-M1", value: "reaches" },
        { key: "B", text: t`arrived`, correct: false, misconceptionId: "C02-M5", value: "arrived" },
        { key: "C", text: t`arrives`, correct: true, value: "arrives" },
        { key: "D", text: t`arrive`, correct: false, misconceptionId: "C02-M2", value: "arrive" },
      ],
      solution: {
        steps: [
          t`The subject is 'a box', one box, so the verb is singular; 'arrive' agrees wrongly with 'medicines'.`,
          t`'Every Monday' is a habit in the present, so 'arrived' is out.`,
          t`In the sense 'arrive', 'reaches' needs a place after it (reaches the centre), and none follows. So the word is **arrives**.`,
        ],
      },
    },
    {
      id: "C02-Q6",
      source: { kind: "authored" },
      stem: t`Choose the option that best fills blank (3) in this passage. 'Every morning at the health centre in Wadgaon, a village near Nanded, Nurse Shalini Pawar opens the doors at eight. Most of her patients are farmers, so she sees them before they leave for the fields. She weighs each newborn baby and ____ (1) it gently on a warm blanket. A box of medicines ____ (2) every Monday from the district hospital. She gives the babies their vaccines and ____ (3) a careful record of each dose, so that no child misses one.'`,
      verify: { kind: "value", inputs: {  }, params: { q: "record" } },
      options: [
        { key: "A", text: t`maintaining`, correct: false, misconceptionId: "C02-M6", value: "maintaining" },
        { key: "B", text: t`does`, correct: false, misconceptionId: "C02-M8", value: "does" },
        { key: "C", text: t`keeps`, correct: true, value: "keeps" },
        { key: "D", text: t`loses`, correct: false, misconceptionId: "C02-M7", value: "loses" },
      ],
      solution: {
        steps: [
          t`'And' joins the gap to 'gives', so it needs the same form, a present verb; 'maintaining' is out.`,
          t`The verbs left are all correct English, so meaning decides: we **keep** a record; we do not 'do' one.`,
          t`'Loses' clashes with 'careful' and with 'so that no child misses one'. So the word is **keeps**.`,
        ],
      },
    },
  ],
};
