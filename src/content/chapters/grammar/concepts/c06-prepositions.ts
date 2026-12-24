import type { Concept } from "../../../types.ts";

const t = String.raw;

export const c06: Concept = {
  id: "C06",
  status: "approved",
  hook: {
    prompt: t`NDA's 2020 paper asked students to find the error in: I prefer seafood than Mediterranean food. Prefer compares two things, so surely than is right?`,
    reveal: t`No. Prefer takes to, not than: I prefer seafood to Mediterranean food. Many words take one fixed preposition, and the papers test the ones that break the pattern you expect.`,
  },
  explanation: {
    intuition: [
      t`A **preposition** is a small word such as at, on, in, for or with that links a noun to the rest of a sentence.`,
      t`The noun or pronoun after it is its **object**: in *on the table*, *table* is the object of *on*.`,
      t`Most prepositions tell us when (at noon), where (in Pune) or how two ideas link (fond of music).`,
      t`Many words take one fixed preposition: we say *fond of music*, never *fond about music*.`,
      t`Some verbs take no preposition at all: we *discuss a plan*, not *discuss about a plan*.`,
      t`NDA tests prepositions in fill-in-the-blank and spot-the-error questions, often with a common Indian-English habit as the trap.`,
    ],
    formal: [
      {
        title: "Is it a preposition?",
        points: [
          t`A word is a preposition only when it has an object, usually right after it: *beyond our control*, *despite the rain*.`,
          t`In *the book I told you about*, the object of *about* comes earlier: *book*.`,
          t`With no object at all, the word is usually an adverb: *over* in *the game is over*; *besides* in *besides, it is late*.`,
          t`When since, before or after starts a **clause** (a group with its own subject and verb), it is a conjunction: *since he came*.`,
          t`Some groups of words work as one preposition: because of, in spite of, owing to, by dint of.`,
        ],
      },
      {
        title: "At, on and in: time",
        points: [
          t`**At** marks a point of time: at 7 pm, at noon, at midnight, at the age of eighteen.`,
          t`**On** marks a day or a date: on Monday, on 15 August, on my birthday.`,
          t`**In** marks a longer period: in June, in 2026, in summer, in the twentieth century.`,
          t`We say in the morning and in the evening, but at night; in the night means one particular night: I woke up in the night.`,
          t`A part of one named day takes on: on Monday morning, on the morning of 26 January.`,
          t`The frames nest: 7 pm lies inside Monday, and Monday inside June: *at 7 pm on Monday in June*.`,
        ],
        figure: {
          alt: "Three nested frames. The smallest, at, holds clock times such as 7 pm and noon. Around it, on holds days and dates. Around both, in holds months, years and seasons.",
          axes: "none",
          view: { x: [0, 10], y: [0, 6] },
          elements: [
            { kind: "box", at: [5, 3], w: 9.6, h: 5.6, tone: "muted", step: 3 },
            { kind: "label", at: [0.5, 5.5], label: "in: June, 2026, summer", labelAt: "se", tone: "muted", step: 3 },
            { kind: "box", at: [5, 2.6], w: 7.6, h: 3.9, tone: "good", step: 2 },
            { kind: "label", at: [1.5, 4.25], label: "on: Monday, 15 August", labelAt: "se", step: 2 },
            { kind: "box", at: [5, 2.3], w: 4.6, h: 1.2, label: "at: 7 pm, noon", step: 1 },
          ],
        },
      },
      {
        title: "At, on and in: place",
        points: [
          t`**At** marks a point, a spot where we meet or stop: at the door, at the gate, at the station.`,
          t`**On** marks a surface: on the table, on the wall, and boating on the lake.`,
          t`**In** marks a space with sides or borders: in the box, in the room, in Pune, in India.`,
          t`At also marks an event: at the meeting, at the wedding, at the prize-giving ceremony.`,
          t`We travel by bus or by train, but on foot: by walk is an error.`,
        ],
        figure: {
          alt: "A room drawn as a frame with a table inside it and a book on the table top. A door is marked on the room's right wall, with a dot just outside it labelled at the door; the book is labelled on the table; the room is labelled in the room.",
          axes: "none",
          view: { x: [0, 10], y: [0, 6] },
          elements: [
            { kind: "box", at: [3.6, 3], w: 6.4, h: 5, tone: "muted" },
            { kind: "segment", from: [6.8, 0.5], to: [6.8, 2.1], tone: "good", step: 1 },
            { kind: "point", at: [7.2, 1.3], label: "at the door", labelAt: "se", step: 1 },
            { kind: "segment", from: [1.8, 2], to: [5.4, 2], step: 2 },
            { kind: "segment", from: [2.2, 2], to: [2.2, 0.5], step: 2 },
            { kind: "segment", from: [5, 2], to: [5, 0.5], step: 2 },
            { kind: "box", at: [3.6, 2.3], w: 1.4, h: 0.6, label: "book", tone: "good", step: 2 },
            { kind: "label", at: [3.6, 2.7], label: "on the table", labelAt: "n", step: 2 },
            { kind: "label", at: [3.6, 5.3], label: "in the room", labelAt: "s", tone: "muted", step: 3 },
          ],
        },
      },
      {
        title: "Since, for, by and until",
        points: [
          t`**For** gives a length of time: for six years, for an hour, for a long time.`,
          t`**Since** gives the starting point, usually with a perfect tense: I have lived here since 2019.`,
          t`A length of time takes for: write for six years, not since six years or from six years.`,
          t`**During** names the period in which something happens: during the monsoon. For says how long.`,
          t`**By** means no later than, for a deadline: submit the form by Friday.`,
          t`**Until** (or till) means up to that time, for something that goes on: the shop stays open until 9 pm.`,
        ],
      },
      {
        title: "In and into, beside and besides",
        points: [
          t`**In** shows where something is: the books are in the bag.`,
          t`**Into** shows movement from outside to inside: the cadets marched into the hall.`,
          t`After put, jump and fall, everyday English often uses in for into: jump in the pool.`,
          t`**Beside** means next to: come and sit beside me.`,
          t`**Besides** means in addition to: besides English, she speaks Tamil and Marathi.`,
          t`A test: if next to fits, write beside; if in addition to fits, write besides.`,
        ],
      },
      {
        title: "Between and among",
        points: [
          t`**Between** is for two people or things: a match between two teams.`,
          t`**Among** is for three or more seen as one group: a leader among his friends, lost among the crowd.`,
          t`Between also goes with more than two when each is named separately: a choice between tea, coffee and milk.`,
          t`So two take between, never among: among the two teams is an error.`,
          t`Between pairs with and, not to: between 10 and 11 am.`,
        ],
      },
      {
        title: "Fixed pairs NDA asks",
        points: [
          t`A **fixed pair** is a word that takes a set preposition in a given sense; learn each pair as one unit.`,
          t`Senior to, junior to, superior to, inferior to and prior to take to, never than.`,
          t`Prefer one thing to another (I prefer tea to coffee, I prefer walking to driving); with two infinitives, prefer to walk rather than drive.`,
          t`Accused of, charged with, married to, abide by, comply with.`,
          t`Consist of, different from (British English also accepts different to), averse to, a cure for, relieve someone of a burden.`,
          t`Despite takes no of: despite the rain, or in spite of the rain.`,
        ],
      },
      {
        title: "Verbs that take no preposition",
        points: [
          t`Some verbs take their object directly, with no preposition in between.`,
          t`Discuss a plan, enter a room, reach Delhi, resemble one's father, tell a friend.`,
          t`Order a meal, attack a post, comprise three parts (but consist of three parts).`,
          t`Their nouns do take one: a discussion about the plan, an attack on the post, entry into the hall.`,
          t`A few pairs have a meaning of their own: enter into an agreement, reach for a pen.`,
          t`So *discuss about it*, *reach to Delhi*, *he told to me* and *comprises of* are all errors.`,
        ],
      },
    ],
    worked: {
      prompt: t`Fill the blanks: India became independent ____ midnight ____ 15 August 1947.`,
      steps: [
        t`Midnight is a point of time, so it takes at: at midnight.`,
        t`15 August 1947 is a date, so it takes on: on 15 August 1947.`,
        t`With only the year we would write in 1947, because a year is a longer period.`,
        t`Put the two together: at midnight on 15 August 1947.`,
      ],
      answer: t`India became independent at midnight on 15 August 1947.`,
    },
    visualSpec: t`Three nested frames for time (in June, on Monday, at 7 pm) and a room with a table and a door for place; the student drags each phrase into the frame where it belongs.`,
  },
  misconceptions: [
    {
      id: "C06-M1",
      mistake: "Uses since with a length of time (since six years), as if since and for meant the same.",
      remediation: "Since needs a starting point: since 2019, since Monday. A length of time takes for: for six years.",
      fallback: { kind: "none" },
    },
    {
      id: "C06-M2",
      mistake: "Uses from for a length of time that runs up to now (from thirty years).",
      remediation: "From marks a starting point and usually pairs with to or till (from 9 to 5). A length of time takes for: for thirty years.",
      fallback: { kind: "none" },
    },
    {
      id: "C06-M3",
      mistake: "Uses during to say how long something lasted (during three years).",
      remediation: "During names the period in which something happens: during the monsoon. To say how long, use for: for three years.",
      fallback: { kind: "none" },
    },
    {
      id: "C06-M4",
      mistake: "Uses in where on is needed: for a day or a date (in 15 June) and for a surface (in the notice board).",
      remediation: "On marks a day or a date (on 15 June, on Monday) and a surface (on the wall, on the notice board). In is for longer periods and enclosed spaces.",
      fallback: { kind: "none" },
    },
    {
      id: "C06-M5",
      mistake: "Uses in where at is needed: for a point such as an age, a clock time or a spot (in the age of seventeen, in the traffic signal).",
      remediation: "At marks a point: at 7 pm, at the age of seventeen, at the traffic signal. In is for a space with sides or a longer period.",
      fallback: { kind: "none" },
    },
    {
      id: "C06-M6",
      mistake: "Uses until or till for a deadline (submit it until Friday).",
      remediation: "By means no later than: submit it by Friday. Until means up to that time, for something that goes on: wait until Friday.",
      fallback: { kind: "none" },
    },
    {
      id: "C06-M7",
      mistake: "Uses among for two people or things, as if between and among meant the same.",
      remediation: "Two take between: between the two brothers. Among is for three or more seen as a group: among friends.",
      fallback: { kind: "none" },
    },
    {
      id: "C06-M8",
      mistake: "Mixes up beside (next to) and besides (in addition to), taking besides to mean next to.",
      remediation: "Beside means next to: the house stands beside the river. Besides means in addition to: besides Hindi, she speaks Tamil.",
      fallback: { kind: "none" },
    },
    {
      id: "C06-M9",
      mistake: "Adds a preposition after a verb that takes its object directly (discuss about, enter into a room, order for, reach to).",
      remediation: "In their usual sense, discuss, enter, reach, resemble, order and attack take their object directly: discuss the plan, enter the academy, order an inquiry.",
      fallback: { kind: "none" },
    },
    {
      id: "C06-M10",
      mistake: "Picks the wrong partner for a fixed pair, guessing it from the meaning (prefer than, consist from, married with someone, accused for).",
      remediation: "Fixed pairs are learnt as units: prefer one thing to another, consist of, abide by, married to, accused of, senior to.",
      fallback: { kind: "none" },
    },
  ],
  items: [
    {
      id: "C06-Q1",
      source: { kind: "pyqvault-practice", ref: "nda/spotting-errors/2019 Apr 5e312e81" },
      stem: t`Choose the word that fills the blank: ____ thirty years he devoted himself to public affairs without taking a holiday.`,
      verify: { kind: "value", inputs: {  }, params: { q: "duration" } },
      options: [
        { key: "A", text: t`Since`, correct: false, misconceptionId: "C06-M1", value: "since_length" },
        { key: "B", text: t`From`, correct: false, misconceptionId: "C06-M2", value: "from_length" },
        { key: "C", text: t`During`, correct: false, misconceptionId: "C06-M3", value: "during_length" },
        { key: "D", text: t`For`, correct: true, value: "for_length" },
      ],
      solution: {
        steps: [
          t`Thirty years is a length of time, so it takes for.`,
          t`Since needs a starting point (since 1990), and from does too (from 1990 to 2020).`,
          t`During names a period (during the war) but does not say how long.`,
          t`So: For thirty years he devoted himself to public affairs.`,
        ],
      },
    },
    {
      id: "C06-Q2",
      source: { kind: "authored" },
      stem: t`Which one of the following sentences is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "time_points" } },
      options: [
        { key: "A", text: t`Rohan joined the academy in the age of seventeen.`, correct: false, misconceptionId: "C06-M5", value: "in_age" },
        { key: "B", text: t`Please submit your project until Friday at noon.`, correct: false, misconceptionId: "C06-M6", value: "until_deadline" },
        { key: "C", text: t`The final was played on the evening of 4 May.`, correct: true, value: "on_dated_evening" },
        { key: "D", text: t`Our school reopens in 15 June after the holidays.`, correct: false, misconceptionId: "C06-M4", value: "in_date" },
      ],
      solution: {
        steps: [
          t`A part of one named day takes on: on the evening of 4 May. This sentence is correct.`,
          t`A date takes on, not in: our school reopens on 15 June.`,
          t`An age is a point, so it takes at: at the age of seventeen.`,
          t`A deadline takes by: submit your project by Friday at noon.`,
        ],
      },
    },
    {
      id: "C06-Q3",
      source: { kind: "authored" },
      stem: t`Find the part with an error, or choose No error: (a) The members met beside the old library, (b) discussed the plan for an hour (c) and agreed that the new block would consist from three rooms.`,
      verify: { kind: "value", inputs: {  }, params: { q: "consist" } },
      options: [
        { key: "A", text: t`(c) and agreed that the new block would consist from three rooms.`, correct: true, value: "c" },
        { key: "B", text: t`No error`, correct: false, misconceptionId: "C06-M10", value: "no_error" },
        { key: "C", text: t`(a) The members met beside the old library,`, correct: false, misconceptionId: "C06-M8", value: "a" },
        { key: "D", text: t`(b) discussed the plan for an hour`, correct: false, misconceptionId: "C06-M9", value: "b" },
      ],
      solution: {
        steps: [
          t`Consist takes of: the new block would consist of three rooms, so the error is in part (c).`,
          t`Beside means next to, so they met beside the old library is right.`,
          t`Discuss takes its object directly, so discussed the plan is right.`,
        ],
      },
    },
    {
      id: "C06-Q4",
      source: { kind: "authored" },
      stem: t`Which one of the following sentences is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "fixed_pairs" } },
      options: [
        { key: "A", text: t`Ravi prefers cricket than hockey in the winter.`, correct: false, misconceptionId: "C06-M10", value: "prefer_than" },
        { key: "B", text: t`Every cadet must abide by the rules of the academy.`, correct: true, value: "abide_by" },
        { key: "C", text: t`The clerk pinned the new notices in the notice board.`, correct: false, misconceptionId: "C06-M4", value: "in_notice_board" },
        { key: "D", text: t`The officer ordered for an inquiry into the accident.`, correct: false, misconceptionId: "C06-M9", value: "ordered_for" },
      ],
      solution: {
        steps: [
          t`Abide by is a fixed pair: every cadet must abide by the rules. This sentence is correct.`,
          t`Prefer takes to: Ravi prefers cricket to hockey.`,
          t`Order takes its object directly: the officer ordered an inquiry.`,
          t`A board is a surface, so the notices go on the notice board.`,
        ],
      },
    },
    {
      id: "C06-Q5",
      source: { kind: "authored" },
      stem: t`Which one of the following sentences is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "place" } },
      options: [
        { key: "A", text: t`The sweets were shared between Asha and her sister.`, correct: true, value: "between_two" },
        { key: "B", text: t`Ravi was waiting for us in the traffic signal.`, correct: false, misconceptionId: "C06-M5", value: "in_bus_stop" },
        { key: "C", text: t`There is a close bond among the two brothers.`, correct: false, misconceptionId: "C06-M7", value: "among_two" },
        { key: "D", text: t`Our old house stands besides the river.`, correct: false, misconceptionId: "C06-M8", value: "besides_river" },
      ],
      solution: {
        steps: [
          t`Two people take between: shared between Asha and her sister. This sentence is correct.`,
          t`So the two brothers have a close bond between them, not among them.`,
          t`Beside means next to: the house stands beside the river.`,
          t`A traffic signal is a point, so we wait at the traffic signal.`,
        ],
      },
    },
    {
      id: "C06-Q6",
      source: { kind: "authored" },
      stem: t`Find the part with an error, or choose No error: (a) Rahul, who has served in the army since six years, (b) entered the academy (c) at the age of seventeen.`,
      verify: { kind: "value", inputs: {  }, params: { q: "since_age" } },
      options: [
        { key: "A", text: t`(c) at the age of seventeen.`, correct: false, misconceptionId: "C06-M5", value: "c" },
        { key: "B", text: t`(b) entered the academy`, correct: false, misconceptionId: "C06-M9", value: "b" },
        { key: "C", text: t`(a) Rahul, who has served in the army since six years,`, correct: true, value: "a" },
        { key: "D", text: t`No error`, correct: false, misconceptionId: "C06-M1", value: "no_error" },
      ],
      solution: {
        steps: [
          t`Six years is a length of time, so it takes for: who has served in the army for six years. The error is in part (a).`,
          t`Enter takes its object directly, so entered the academy is right.`,
          t`An age is a point, so at the age of seventeen is right.`,
        ],
      },
    },
  ],
};
