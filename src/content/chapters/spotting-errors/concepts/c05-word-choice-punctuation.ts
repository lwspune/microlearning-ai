import type { Concept } from "../../../types.ts";

const t = String.raw;

export const c05: Concept = {
  id: "C05",
  status: "approved",
  hook: {
    prompt: t`NDA's 2020 paper gave: *(a) This building (b) comprises of six houses, (c) three parking lots and one basement. (d) No error*. It reads smoothly. Is there an error?`,
    reveal: t`Yes, in (b). *Comprise* means *consist of*, so it takes its object directly: the building comprises six houses. Reading for sense walks past it; checking the small word after the verb catches it.`,
  },
  explanation: {
    intuition: [
      t`This lesson covers errors in a single word: the wrong word, the wrong preposition, or a word that is not needed.`,
      t`In past NDA papers they are the commonest spotting errors, and nearly half of them turn on a preposition.`,
      t`The sentence still makes sense, so reading for meaning walks straight past them.`,
      t`So look at the few places in each part where these errors hide: its **hotspots**.`,
      t`At each hotspot, compare the word with the fixed form you have learnt.`,
      t`A hotspot that passes is right, however odd it sounds.`,
    ],
    formal: [
      {
        title: "Scan each part for hotspots",
        points: [
          t`A **hotspot** is a word where word-choice errors usually sit; most parts have one or two.`,
          t`Hotspot 1: the preposition after a verb, an adjective or a noun. Is it the fixed one?`,
          t`Hotspot 2: a preposition or small word that may not be needed at all.`,
          t`Hotspot 3: a word with a look-alike twin, such as *affect* and *effect*.`,
          t`Hotspot 4: an adverb, a counting word, or a word that repeats the sense.`,
          t`Hotspot 5: an apostrophe. A part with no hotspot needs only the usual checklist.`,
        ],
      },
      {
        title: "The wrong preposition",
        points: [
          t`At a word that takes a fixed preposition, say the pair as one unit and compare it with the one you learnt.`,
          t`This is the commonest error in NDA's word-choice questions.`,
          t`Slips set in NDA and practice papers: *senior than*, *married with*, *angry on*, *stay clear from*, *accompanied with*, *prefer than*.`,
          t`The right pairs: *senior to*, *married to*, *angry with* a person, *stay clear of*, *accompanied by* a person, *prefer to*.`,
          t`Others asked: *apprised of*, *a contemporary of*, *at risk of*, *in different directions*.`,
          t`*Arrive at* a place or *in* a city or country (never *arrive to*); Grammar's Prepositions lesson has more pairs.`,
        ],
      },
      {
        title: "The word that is not needed",
        points: [
          t`Some verbs take their object straight after them, with no preposition between.`,
          t`Papers set: *discussing about the issue*, *describe about*, *comprises of*, *answered to the question*, *told to Divya* (but *told the news to Divya* is right).`,
          t`Test: say the verb with its object alone. *Discuss the issue* is complete, so *about* is extra.`,
          t`Some phrases have one fixed small word: *cope with*, *dispose of*, *despite*; not *cope up with*, *dispose off*, *despite of*.`,
          t`A phrasal verb needs its own particle: *point out*, *make up*, *put up at* a hotel.`,
          t`A different sense can need a preposition: *enter into an agreement* and *reach for a pen* are correct.`,
        ],
      },
      {
        title: "A word with a twin",
        points: [
          t`When a part holds a word with a look-alike, ask which job and which sense the sentence needs.`,
          t`*Affect* is usually the verb, *effect* the noun: rain affects crops; the effects of rain.`,
          t`*Rise* takes no object, *raise* takes one: prices rise; we raise the flag.`,
          t`*Lie* (lay, lain) means to rest, *lay* (laid, laid) to put down: he lay down; she laid the table.`,
          t`*Beside* means next to, *besides* in addition to; *principal* means main, *principle* a rule.`,
          t`The Vocabulary lesson on confusable words has more pairs; NDA also set *found* for *founded*.`,
        ],
      },
      {
        title: "Counts, adverbs and extra words",
        points: [
          t`*Fewer* goes with things you count, *less* with amounts: fewer mistakes, less water.`,
          t`*Between* is mostly for two, *among* for more than two as a group: between the two countries, among the four teams.`,
          t`*Hard* and *fast* are adverbs as they stand: work hard, run fast; *fastly* is not a word.`,
          t`*Hardly* means scarcely: *he hardly worked* means he did almost no work.`,
          t`**Redundancy** is an extra word that repeats a sense already there: *return back*, *repeat again*, *revert back*.`,
          t`Indian English adds words too: write *my cousin*, not *my cousin brother*.`,
        ],
      },
      {
        title: "The apostrophe",
        points: [
          t`*Its* is the possessive, like *his*: the army and its traditions.`,
          t`*It's* is short for *it is* or *it has*: it's late; it's been a long day.`,
          t`Test: put *it is* or *it has* in its place; if the sentence still works, write *it's*; if not, *its*.`,
          t`A noun's possessive takes an apostrophe and s: my brother's position, one's dreams, India's strengths.`,
          t`A plural that ends in s takes the apostrophe after the s: the cadets' mess.`,
          t`NDA papers set *it's* for *its* in both 2022 and 2023.`,
        ],
      },
      {
        title: "Correct, though it looks wrong",
        points: [
          t`Before you mark a part, name the rule it breaks; if you cannot, leave it.`,
          t`*The cadets passed out of the academy* is correct British English for finishing training (a passing-out parade); for a college, say *graduated from*.`,
          t`*Beside the gate*, *enter into an agreement* and *reach for a pen* are right in their senses.`,
          t`Some pairs vary: *different from* or *to*, *angry with* or *at* a person.`,
          t`Write the first of each pair; some practice books mark *different to* or *angry at* as errors, so check the other parts first.`,
          t`NDA papers have not keyed either.`,
        ],
      },
    ],
    worked: {
      prompt: t`Find the error, if any: (a) The cadets reached the camp (b) by walk after the trucks broke down (c) on the hill road. (d) No error`,
      steps: [
        t`Read it whole: the trucks broke down, so the cadets walked to the camp. It makes sense, so check the hotspots.`,
        t`(a): *reach* takes its object directly, *reached the camp*, with no *to*. That passes.`,
        t`(b): we travel *by bus* or *by train*, but *on foot*; *by walk* is not English. This fails.`,
        t`(c): a road is a surface, so *on the hill road* fits. That passes.`,
      ],
      answer: t`(b): the cadets reached the camp on foot after the trucks broke down on the hill road.`,
    },
    visualSpec: t`A sentence in three tiles with its hotspots lit: tap a hotspot to set the word beside its fixed form, and the tile turns green or red.`,
  },
  misconceptions: [
    {
      id: "C05-M1",
      mistake: "Adds a preposition to a verb that takes its object directly (discuss about, comprises of, answer to, told to her, cope up with), so may also mark a correct discussed the route as wrong.",
      remediation: "Discuss, describe and comprise take their object directly, and so does answer when it means reply. Tell takes the person directly (told Divya) unless the thing told comes first (told the news to Divya). Cope with and dispose of need no extra word.",
      fallback: { kind: "ext", topic: "prepositions" },
    },
    {
      id: "C05-M2",
      mistake: "Picks a preposition by its sense instead of the fixed one (senior than, married with, angry on, stay clear from), so may mark a correct senior to as wrong.",
      remediation: "Many words take one fixed preposition: senior to, married to, angry with a person, stay clear of. Learn each pair as one unit.",
      fallback: { kind: "ext", topic: "prepositions" },
    },
    {
      id: "C05-M3",
      mistake: "Mixes up rise and raise (or lie and lay): uses raise with no object, or marks a correct rise or rose as wrong.",
      remediation: "Rise and lie take no object: air rises, the drivers rose. Raise and lay take one: raise the flag, lay the table.",
      fallback: { kind: "ext", topic: "transitive and intransitive verbs" },
    },
    {
      id: "C05-M4",
      mistake: "Mixes up look-alike words, either way round: effect for affect, besides for beside, principle for principal.",
      remediation: "Find the job and the sense first: affect is usually the verb, effect the noun; beside means next to, besides in addition to.",
      fallback: { kind: "ext", topic: "confusable words" },
    },
    {
      id: "C05-M5",
      mistake: "Thinks hardly is the adverb of hard, so writes worked hardly or marks a correct worked hard as wrong.",
      remediation: "Hard is its own adverb: work hard. Hardly means scarcely, almost not, so worked hardly says the opposite.",
      fallback: { kind: "ext", topic: "adverbs" },
    },
    {
      id: "C05-M6",
      mistake: "Misses a word that repeats a sense already there (return back, repeat again, cousin brother), taking it for emphasis.",
      remediation: "Return and repeat already contain back and again: repeat it, return to camp. Cut a word that adds no new sense.",
      fallback: { kind: "concept", id: "C01" },
    },
    {
      id: "C05-M7",
      mistake: "Mixes up its and it's: writes it's for the possessive, or marks a correct it's (it is) as wrong.",
      remediation: "Its is the possessive, like his: the convoy lost its way. It's means it is or it has: it's the last week.",
      fallback: { kind: "ext", topic: "the apostrophe" },
    },
    {
      id: "C05-M8",
      mistake: "Mixes up fewer and less: thinks fewer is wrong with people or things counted, or that less fits countable plurals.",
      remediation: "Fewer goes with things you count (fewer cadets), less with amounts (less water). Fewer cadets passed is right.",
      fallback: { kind: "ext", topic: "countable and uncountable nouns" },
    },
    {
      id: "C05-M9",
      mistake: "Marks the part that holds the word setting the rule (discussed, does, senior) instead of the part with the faulty word.",
      remediation: "The word that sets the rule is usually right. Mark the part that holds the wrong preposition or wrong form, such as about or effect.",
      fallback: { kind: "concept", id: "C01" },
    },
    {
      id: "C05-M10",
      mistake: "Marks a correct part because it sounds like Indian English or unusual (passed out of the academy).",
      remediation: "Cadets pass out of an academy: that is standard British English, as in a passing-out parade. Name the rule a part breaks before marking it.",
      fallback: { kind: "concept", id: "C01" },
    },
  ],
  items: [
    {
      id: "C05-Q1",
      source: { kind: "authored" },
      stem: t`Find the part of the sentence that has an error. If there is none, choose No error. (a) The coach discussed (b) about the plan with us (c) beside the practice nets.`,
      verify: { kind: "value", inputs: {  }, params: { q: "discussed" } },
      options: [
        { key: "A", text: t`(a) The coach discussed`, correct: false, misconceptionId: "C05-M9", value: "part_a" },
        { key: "B", text: t`(b) about the plan with us`, correct: true, value: "part_b" },
        { key: "C", text: t`(c) beside the practice nets.`, correct: false, misconceptionId: "C05-M4", value: "part_c" },
        { key: "D", text: t`No error`, correct: false, misconceptionId: "C05-M1", value: "no_error" },
      ],
      solution: {
        steps: [
          t`Hotspot: the word after *discussed*. *Discuss* takes its object directly: the coach discussed the plan with us.`,
          t`So *about* in (b) is extra. *Discussed* in (a) is the right verb, so mark (b).`,
          t`*Beside* means next to, which fits the nets, so (c) is right.`,
        ],
      },
    },
    {
      id: "C05-Q2",
      source: { kind: "authored" },
      stem: t`Find the part of the sentence that has an error. If there is none, choose No error. (a) The pilot was angry on the crew (b) because fewer of them than he had expected (c) had worked hard on the drill.`,
      verify: { kind: "value", inputs: {  }, params: { q: "angry" } },
      options: [
        { key: "A", text: t`(a) The pilot was angry on the crew`, correct: true, value: "part_a" },
        { key: "B", text: t`(b) because fewer of them than he had expected`, correct: false, misconceptionId: "C05-M8", value: "part_b" },
        { key: "C", text: t`(c) had worked hard on the drill.`, correct: false, misconceptionId: "C05-M5", value: "part_c" },
        { key: "D", text: t`No error`, correct: false, misconceptionId: "C05-M2", value: "no_error" },
      ],
      solution: {
        steps: [
          t`*Angry* takes *with* before a person: the pilot was angry with the crew.`,
          t`*Fewer* fits *them*, people you count, so (b) is right.`,
          t`*Worked hard* is right: *hard* is its own adverb, and *hardly* would mean almost not.`,
        ],
      },
    },
    {
      id: "C05-Q3",
      source: { kind: "pyqvault-practice", ref: "nda/spotting-errors/2021 Sep e15b0bf1" },
      stem: t`Find the part of the sentence that has an error. If there is none, choose No error. (a) Why does the lapse rate (b) effect the tendency (c) of air to rise?`,
      verify: { kind: "value", inputs: {  }, params: { q: "lapse" } },
      options: [
        { key: "A", text: t`(a) Why does the lapse rate`, correct: false, misconceptionId: "C05-M9", value: "part_a" },
        { key: "B", text: t`(b) effect the tendency`, correct: true, value: "part_b" },
        { key: "C", text: t`(c) of air to rise?`, correct: false, misconceptionId: "C05-M3", value: "part_c" },
        { key: "D", text: t`No error`, correct: false, misconceptionId: "C05-M4", value: "no_error" },
      ],
      solution: {
        steps: [
          t`After *does*, the sentence needs a verb meaning to influence: *affect*. *Effect* is usually a noun.`,
          t`As a verb, *effect* means to bring about, which does not fit: the lapse rate influences the tendency; it does not create it.`,
          t`*Rise* takes no object, and air rises by itself, so (c) is right.`,
          t`So the error is in (b): why does the lapse rate affect the tendency of air to rise?`,
        ],
      },
    },
    {
      id: "C05-Q4",
      source: { kind: "authored" },
      stem: t`Find the part of the sentence that has an error. If there is none, choose No error. (a) The cadets passed out of the academy in May, (b) and the general, who is senior to the commandant, (c) praised them for working hard.`,
      verify: { kind: "value", inputs: {  }, params: { q: "passed" } },
      options: [
        { key: "A", text: t`(a) The cadets passed out of the academy in May,`, correct: false, misconceptionId: "C05-M10", value: "part_a" },
        { key: "B", text: t`(b) and the general, who is senior to the commandant,`, correct: false, misconceptionId: "C05-M2", value: "part_b" },
        { key: "C", text: t`(c) praised them for working hard.`, correct: false, misconceptionId: "C05-M5", value: "part_c" },
        { key: "D", text: t`No error`, correct: true, value: "no_error" },
      ],
      solution: {
        steps: [
          t`*Passed out of the academy* is correct British English for cadets who finish their training.`,
          t`*Senior* takes *to*, so *senior to every officer here* is right.`,
          t`*Working hard* is right; *hardly* would mean almost not. Every part passes, so there is no error.`,
        ],
      },
    },
    {
      id: "C05-Q5",
      source: { kind: "authored" },
      stem: t`Find the part of the sentence that has an error. If there is none, choose No error. (a) Fewer cadets passed the test this year, (b) and since it's the last week of term, (c) those who failed must repeat it again tomorrow.`,
      verify: { kind: "value", inputs: {  }, params: { q: "repeat" } },
      options: [
        { key: "A", text: t`(a) Fewer cadets passed the test this year,`, correct: false, misconceptionId: "C05-M8", value: "part_a" },
        { key: "B", text: t`(b) and since it's the last week of term,`, correct: false, misconceptionId: "C05-M7", value: "part_b" },
        { key: "C", text: t`(c) those who failed must repeat it again tomorrow.`, correct: true, value: "part_c" },
        { key: "D", text: t`No error`, correct: false, misconceptionId: "C05-M6", value: "no_error" },
      ],
      solution: {
        steps: [
          t`*Repeat* already means do again, so *again* is extra: those who failed must repeat it tomorrow.`,
          t`*Fewer* goes with cadets, whom you count, so (a) is right.`,
          t`*It's* here stands for *it is*, so (b) is right too. The error is in (c).`,
        ],
      },
    },
    {
      id: "C05-Q6",
      source: { kind: "authored" },
      stem: t`Find the part of the sentence that has an error. If there is none, choose No error. (a) In the fog the convoy lost it's way, (b) so the drivers rose early the next morning (c) and discussed the route with the guide.`,
      verify: { kind: "value", inputs: {  }, params: { q: "convoy" } },
      options: [
        { key: "A", text: t`(a) In the fog the convoy lost it's way,`, correct: true, value: "part_a" },
        { key: "B", text: t`(b) so the drivers rose early the next morning`, correct: false, misconceptionId: "C05-M3", value: "part_b" },
        { key: "C", text: t`(c) and discussed the route with the guide.`, correct: false, misconceptionId: "C05-M1", value: "part_c" },
        { key: "D", text: t`No error`, correct: false, misconceptionId: "C05-M7", value: "no_error" },
      ],
      solution: {
        steps: [
          t`The way belongs to the convoy, so it needs the possessive *its*: the convoy lost its way.`,
          t`*Rose* is right: *rise* takes no object, and the drivers got up by themselves.`,
          t`*Discussed the route* is right, since *discuss* takes no preposition. The error is in (a).`,
        ],
      },
    },
  ],
};
