import type { Concept } from "../../../types.ts";

const t = String.raw;

export const c05: Concept = {
  id: "C05",
  status: "approved",
  hook: {
    prompt: t`Ravi wrote: 'I waited a hour for an university bus.' His teacher marked both articles wrong. But h is a consonant and u is a vowel. What did Ravi miss?`,
    reveal: t`A and an go by the first **sound**, not the first letter. The h of hour is silent, so it starts with a vowel sound: an hour. University starts with a 'yoo' sound, a consonant sound: a university.`,
  },
  explanation: {
    intuition: [
      t`A **noun** names a person, place, thing or idea: boy, Pune, book, honesty.`,
      t`A **determiner** is a word before a noun that tells which one or how many: a, the, this, that, my, some, each.`,
      t`The **articles** are a, an and the, the commonest determiners.`,
      t`A and an mean 'one, any one': a book, an egg.`,
      t`The means 'that particular one, the one we both know': the book on the table.`,
      t`**Quantifiers** such as few, little, many and much tell how many or how much.`,
    ],
    formal: [
      {
        title: "A or an: go by sound",
        points: [
          t`A **countable** noun can be counted and has a plural: one book, two books.`,
          t`An **uncountable** noun has no plural and is not counted: advice, news, information, furniture, milk.`,
          t`A and an usually go before a singular countable noun, not before advice, news or information: say some advice, not an advice.`,
          t`Use **an** before a vowel sound: an hour, an honest man, an heir, an MLA (said 'em-el-ay').`,
          t`Use **a** before a consonant sound: a university ('yoo'), a European ('yoo'), a one-rupee coin ('won').`,
          t`An h gives a vowel sound only when it is silent; a sounded h takes a: a house, a hundred, a huge tree.`,
        ],
      },
      {
        title: "The: known or unique",
        points: [
          t`**The** marks a noun the listener can pick out: the man in that corner, the pen I lent you.`,
          t`A noun first named takes a; named again, it takes the: I saw a dog; the dog was hungry.`,
          t`Things that are the only ones of their kind take the: the sun, the moon, the earth, the sky.`,
          t`A **superlative** (tallest, best) or an **ordinal** (first, ninth) usually takes the: the tallest boy, the ninth planet.`,
          t`But a possessive replaces it (my best friend), and a most means 'very' (a most useful book).`,
        ],
      },
      {
        title: "The for a whole class",
        points: [
          t`The + an adjective names a whole class of people and takes a plural verb: the rich are not always happy.`,
          t`The + a singular noun can stand for a whole class: the cow is a useful animal.`,
          t`But man, meaning all people, takes no article: man is mortal.`,
        ],
      },
      {
        title: "Names that take the",
        points: [
          t`Most names of people, cities, states and countries take no article: Ravi, Pune, India; but the USA, the UK.`,
          t`Rivers, seas, oceans, and names like 'the Bay of …' or 'the Gulf of …' take the: the Ganga, the Bay of Bengal.`,
          t`Mountain ranges and deserts take the: the Himalayas, the Western Ghats, the Thar.`,
          t`A single peak, lake or island takes no article: Mount Everest, Dal Lake, Majuli. A group takes the: the Andamans.`,
          t`Newspapers, holy books and many famous buildings take the: the Hindu, the Gita, the Red Fort, the Taj Mahal.`,
          t`A building named after a person or place often takes none: Rashtrapati Bhavan, Buckingham Palace.`,
        ],
      },
      {
        title: "When no article is used",
        points: [
          t`A plural or uncountable noun used in general often takes no article: dogs are loyal, milk is good for you.`,
          t`Meals: have breakfast, after lunch. With an adjective, a: a heavy breakfast. A particular meal takes the: the lunch at the hotel.`,
          t`Games: play cricket, play chess; but musical instruments take the: play the sitar.`,
          t`Languages and subjects: speak Marathi, study history; but the Marathi language.`,
          t`Abstract nouns in general: honesty is the best policy; but the honesty of this boy surprised us.`,
          t`A place used for its main purpose: go to school, go to bed; but she went to the school to meet the principal.`,
        ],
      },
      {
        title: "Few, a few and little",
        points: [
          t`A **quantifier** is a determiner that tells how many or how much: few, many, little, much.`,
          t`With plural countable nouns: few, a few, many, fewer (few books, many cars, fewer students).`,
          t`With uncountable nouns: little, a little, much, less (little milk, much time, less water).`,
          t`**Few** and **little** alone mean hardly any, a negative idea: he has few friends, so he feels lonely.`,
          t`**A few** and **a little** mean some, a positive idea: we have a little money, enough for tea.`,
          t`**The few** means all of the small number there are: he lent me the few books he had.`,
        ],
        figure: {
          alt: "An arrow pointing right, with three dots on it. Above the dots, for countable nouns: few, a few, many. Below them, for uncountable nouns: little, a little, much. Under few and little: hardly any; under a few and a little: some.",
          axes: "none",
          view: { x: [0, 10], y: [0, 5] },
          elements: [
            { kind: "vector", from: [2.6, 2.8], to: [9.7, 2.8], tone: "muted", step: 2 },
            { kind: "point", at: [3.6, 2.8], step: 2 },
            { kind: "point", at: [6, 2.8], step: 2 },
            { kind: "point", at: [8.4, 2.8], step: 2 },
            { kind: "label", at: [1.25, 3.55], label: "countable", labelAt: "n", step: 2, tone: "muted" },
            { kind: "label", at: [3.6, 3.55], label: "few", labelAt: "n", step: 2 },
            { kind: "label", at: [6, 3.55], label: "a few", labelAt: "n", step: 2 },
            { kind: "label", at: [8.4, 3.55], label: "many", labelAt: "n", step: 2 },
            { kind: "label", at: [1.25, 2.05], label: "uncountable", labelAt: "s", step: 3, tone: "muted" },
            { kind: "label", at: [3.6, 2.05], label: "little", labelAt: "s", step: 3 },
            { kind: "label", at: [6, 2.05], label: "a little", labelAt: "s", step: 3 },
            { kind: "label", at: [8.4, 2.05], label: "much", labelAt: "s", step: 3 },
            { kind: "label", at: [3.6, 0.75], label: "hardly any", labelAt: "s", step: 4, tone: "bad" },
            { kind: "label", at: [6, 0.75], label: "some", labelAt: "s", step: 5, tone: "good" },
          ],
        },
      },
      {
        title: "Much, many, fewer and number",
        points: [
          t`**Much** goes with uncountable nouns and **many** with plurals: much time, many hours.`,
          t`Careful writing uses **fewer** with plural nouns and **less** with amounts: fewer students, less milk.`,
          t`With time, money and distance after than, less is normal: less than five kilometres.`,
          t`So say a smaller number of students, not less number of students.`,
          t`**A number of** means many and takes a plural verb: a number of boys were late.`,
          t`**The number of** is the count itself and takes a singular verb: the number of boys is small.`,
        ],
      },
      {
        title: "Each and every",
        points: [
          t`**Each** looks at members one by one, from two upwards: she wore a ring on each hand.`,
          t`**Every** looks at a group of three or more: every student in the class.`,
          t`Each can take of; every cannot: each of the boys, every one of the boys, never every of the boys.`,
          t`Each or every before a noun takes a singular noun and verb: each boy has a bag.`,
          t`Each of + a plural noun still takes a singular verb: each of the boys has a bag.`,
          t`After a plural subject the verb is plural: they each have a bag. Every + a number takes a plural noun: every two days.`,
        ],
      },
      {
        title: "Some and any",
        points: [
          t`**Some** goes in positive sentences, offers and requests: I have some money; would you like some tea?`,
          t`**Any** goes in negatives and questions: is there any milk? But in a positive sentence, any child means no matter which child.`,
        ],
      },
    ],
    worked: {
      prompt: t`Fill each blank with few, a few, little or a little. (i) There is ___ water in the tank, so we cannot water the garden today. (ii) We still have ___ minutes, so let us finish this page.`,
      steps: [
        t`Water is uncountable, so (i) needs little or a little; minutes are counted, so (ii) needs few or a few.`,
        t`In (i), 'we cannot water the garden' shows there is hardly any water: a negative idea, so little.`,
        t`In (ii), 'let us finish' shows there is still some time: a positive idea, so a few.`,
      ],
      answer: t`(i) little, (ii) a few`,
    },
    visualSpec: t`Two sorting bins, 'countable' and 'uncountable': the student drags nouns such as advice, chair and news into them, then picks the quantifier each bin allows.`,
  },
  misconceptions: [
    {
      id: "C05-M1",
      mistake: "Picks a or an by the first letter, not the first sound: a hour, a honest man, a MLA, an university, an European.",
      remediation: "A and an go by the first sound. A silent h and a letter said as 'em' begin with a vowel sound (an hour, an MLA); 'yoo' and 'won' are consonant sounds (a university, a one-rupee coin).",
      fallback: { kind: "none" },
    },
    {
      id: "C05-M2",
      mistake: "Thinks every word beginning with h takes an, because hour and honest do: an huge crowd, an house.",
      remediation: "An h gives a vowel sound only when it is silent (an hour, an honest man, an heir). Where the h is sounded, use a: a huge crowd, a house, a hundred.",
      fallback: { kind: "none" },
    },
    {
      id: "C05-M3",
      mistake: "Puts a or an before an uncountable noun: an advice, a news, an information.",
      remediation: "A and an go before a singular countable noun. Advice, news and information are uncountable: say some advice, a piece of news.",
      fallback: { kind: "ext", topic: "countable and uncountable nouns" },
    },
    {
      id: "C05-M4",
      mistake: "Thinks a name never takes the, so leaves it out before rivers, mountain ranges and newspapers (Ganga, Himalayas, Hindu) and finds the Hindu wrong.",
      remediation: "Most names of people, cities and countries take no article, but rivers, seas, mountain ranges and newspapers take the: the Ganga, the Himalayas, the Hindu.",
      fallback: { kind: "none" },
    },
    {
      id: "C05-M5",
      mistake: "Puts the before a noun used in general: a meal, a game or an abstract idea (the breakfast, the chess, the honesty).",
      remediation: "A meal, a game, a language or an abstract idea used in general takes no article: after breakfast, play chess, honesty pays. Use the only for a particular one: the breakfast at the hotel.",
      fallback: { kind: "none" },
    },
    {
      id: "C05-M6",
      mistake: "Takes few and a few (little and a little) to mean the same, missing that few and little alone mean hardly any.",
      remediation: "Few and little alone mean hardly any, a negative idea: he has few friends, so he is lonely. A few and a little mean some, a positive idea.",
      fallback: { kind: "none" },
    },
    {
      id: "C05-M7",
      mistake: "Ignores countable and uncountable when picking a quantifier: much or less with plural nouns (much friends, less number of students), many with uncountable ones (many information).",
      remediation: "Many, few and fewer go with plural countable nouns; much, little and less go with uncountable ones. Say many friends, a smaller number of students, much information.",
      fallback: { kind: "ext", topic: "countable and uncountable nouns" },
    },
    {
      id: "C05-M8",
      mistake: "Uses some and any as if they were the same: any in a plain positive statement (has any friends, gave us any information), or some in a negative.",
      remediation: "Some goes in positive sentences, offers and requests; any goes in negatives and questions. In a positive sentence any means 'no matter which': any child can do this.",
      fallback: { kind: "none" },
    },
    {
      id: "C05-M9",
      mistake: "Uses every like each, putting of straight after it: every of the students.",
      remediation: "Each can take of (each of the students); every cannot, so say every one of the students. Each also works for two; every is for three or more.",
      fallback: { kind: "none" },
    },
    {
      id: "C05-M10",
      mistake: "Thinks the number of means many, so gives it a plural verb as with a number of.",
      remediation: "A number of means many and takes a plural verb: a number of boys were late. The number of is the count itself and takes a singular verb: the number of boys is small.",
      fallback: { kind: "none" },
    },
  ],
  items: [
    {
      id: "C05-Q1",
      source: { kind: "authored" },
      stem: t`In which one of the following phrases is the article used correctly?`,
      verify: { kind: "value", inputs: {  }, params: { q: "a_an" } },
      options: [
        { key: "A", text: t`an huge crowd`, correct: false, misconceptionId: "C05-M2", value: "an_huge" },
        { key: "B", text: t`a honest answer`, correct: false, misconceptionId: "C05-M1", value: "a_honest" },
        { key: "C", text: t`a one-day match`, correct: true, value: "a_one_day" },
        { key: "D", text: t`a good advice`, correct: false, misconceptionId: "C05-M3", value: "a_good_advice" },
      ],
      solution: {
        steps: [
          t`One is said 'won', a consonant sound, so a one-day match is correct.`,
          t`The h of honest is silent, so it needs an: an honest answer. The h of huge is sounded, so a huge crowd.`,
          t`Advice is uncountable and takes no a: some advice, or a piece of advice.`,
        ],
      },
    },
    {
      id: "C05-Q2",
      source: { kind: "authored" },
      stem: t`Which part of the following sentence has an error? (a) Every day after the breakfast, (b) Ravi reads the Hindu (c) with a European friend. No error`,
      verify: { kind: "value", inputs: {  }, params: { q: "meal" } },
      options: [
        { key: "A", text: t`Every day after the breakfast,`, correct: true, value: "part_a" },
        { key: "B", text: t`Ravi reads the Hindu`, correct: false, misconceptionId: "C05-M4", value: "part_b" },
        { key: "C", text: t`with a European friend.`, correct: false, misconceptionId: "C05-M1", value: "part_c" },
        { key: "D", text: t`No error`, correct: false, misconceptionId: "C05-M5", value: "no_error" },
      ],
      solution: {
        steps: [
          t`A meal named in general takes no article: every day after breakfast, not after the breakfast. The error is in (a).`,
          t`Newspapers take the, so the Hindu in (b) is correct.`,
          t`European starts with a 'yoo' sound, a consonant sound, so a European in (c) is correct.`,
        ],
      },
    },
    {
      id: "C05-Q3",
      source: { kind: "authored" },
      stem: t`Choose the word that fits the blank: Ravi is shy and has ___ friends; he is almost always alone.`,
      verify: { kind: "value", inputs: {  }, params: { q: "few" } },
      options: [
        { key: "A", text: t`a few`, correct: false, misconceptionId: "C05-M6", value: "a_few_q" },
        { key: "B", text: t`any`, correct: false, misconceptionId: "C05-M8", value: "any_q" },
        { key: "C", text: t`much`, correct: false, misconceptionId: "C05-M7", value: "much_q" },
        { key: "D", text: t`few`, correct: true, value: "few_q" },
      ],
      solution: {
        steps: [
          t`Friends is a plural countable noun, so much is ruled out; any does not fit a positive statement.`,
          t`'He is almost always alone' shows he has hardly any friends: a negative idea.`,
          t`Few alone means hardly any, so the answer is few; a few would mean he has some friends.`,
        ],
      },
    },
    {
      id: "C05-Q4",
      source: { kind: "authored" },
      stem: t`Which one of the following sentences is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "number" } },
      options: [
        { key: "A", text: t`The number of students in the class were forty.`, correct: false, misconceptionId: "C05-M10", value: "the_number_were" },
        { key: "B", text: t`A number of students were absent today.`, correct: true, value: "a_number_were" },
        { key: "C", text: t`Every of the students was present today.`, correct: false, misconceptionId: "C05-M9", value: "every_of" },
        { key: "D", text: t`Less number of students came today.`, correct: false, misconceptionId: "C05-M7", value: "less_number" },
      ],
      solution: {
        steps: [
          t`A number of means many and takes a plural verb: a number of students were absent is correct.`,
          t`The number of is a count and takes a singular verb: the number of students was forty.`,
          t`Students are counted, so say a smaller number of students, not less number; and every one of, not every of.`,
        ],
      },
    },
    {
      id: "C05-Q5",
      source: { kind: "authored" },
      stem: t`Choose the word that fits the blank: The clerk at the station gave us ___ information about the trains.`,
      verify: { kind: "value", inputs: {  }, params: { q: "info" } },
      options: [
        { key: "A", text: t`an`, correct: false, misconceptionId: "C05-M3", value: "an_q" },
        { key: "B", text: t`some`, correct: true, value: "some_q" },
        { key: "C", text: t`any`, correct: false, misconceptionId: "C05-M8", value: "any_q" },
        { key: "D", text: t`many`, correct: false, misconceptionId: "C05-M7", value: "many_q" },
      ],
      solution: {
        steps: [
          t`Information is uncountable, so it takes neither an nor many.`,
          t`In a positive statement the quantifier is some; any goes in negatives and questions.`,
          t`So the clerk gave us some information.`,
        ],
      },
    },
    {
      id: "C05-Q6",
      source: { kind: "authored" },
      stem: t`Which one of the following sentences is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "the" } },
      options: [
        { key: "A", text: t`My grandfather plays the chess after dinner.`, correct: false, misconceptionId: "C05-M5", value: "the_chess" },
        { key: "B", text: t`My grandfather was a MLA for ten years.`, correct: false, misconceptionId: "C05-M1", value: "a_mla" },
        { key: "C", text: t`My grandfather swims in the Ganga every morning.`, correct: true, value: "the_ganga" },
        { key: "D", text: t`My grandfather trekked in Himalayas last year.`, correct: false, misconceptionId: "C05-M4", value: "no_the_himalayas" },
      ],
      solution: {
        steps: [
          t`Rivers take the, so swims in the Ganga is correct.`,
          t`Mountain ranges take the too: trekked in the Himalayas. A game in general takes none: plays chess.`,
          t`MLA is said 'em-el-ay', beginning with a vowel sound, so an MLA.`,
        ],
      },
    },
  ],
};
