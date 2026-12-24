import type { Concept } from "../../../types.ts";

const t = String.raw;

export const c02: Concept = {
  id: "C02",
  status: "approved",
  hook: {
    prompt: t`NDA 2022 asked which part has the error: *Sujini has met her old friend Guru* / *before she shifted* / *to Hyderabad two years ago.* Which part is it?`,
    reveal: t`The first part. *Before she shifted to Hyderabad two years ago* is finished past time, and the present perfect *has met* cannot go with it. Use the simple past, *Sujini met her old friend Guru*, or the past perfect, *had met*, to stress that the meeting came first; after *before*, both are correct.`,
  },
  explanation: {
    intuition: [
      t`A **verb** names an action or a state (*write*, *know*); its **tense** is the form that places it in time: past, present or future.`,
      t`Each time has four forms, simple, continuous, perfect and perfect continuous, so English has twelve tenses.`,
      t`A simple form sees the action whole, as a point: *I met him yesterday.*`,
      t`A continuous form sees it in progress, as a span: *I was reading at eight.*`,
      t`A perfect form looks back from a time at an action done before it: *I have finished the book.*`,
      t`A perfect continuous form runs up to a time, here up to now: *I have been living here since 2020.*`,
    ],
    formal: [
      {
        title: "The four present forms",
        points: [
          t`**Simple present**, *she writes*: habits, facts and timetables, with *always*, *usually*, *every day*.`,
          t`**Present continuous**, *she is writing*: an action going on now, with *now*, *at the moment*, *Look!*`,
          t`**Present perfect**, *she has written*: a past action linked to now, with *already*, *yet*, *just*, *ever*.`,
          t`**Present perfect continuous**, *she has been writing*: an action from the past still going on, with *since* and *for*.`,
          t`The **base form** is the bare verb (*go*, *write*); the **past participle** is the form after *have* (*gone*, *written*).`,
          t`Questions and negatives of the simple present use *do* or *does* + the base form, except with *be*: *She does not like tea.*`,
        ],
      },
      {
        title: "The four past forms",
        points: [
          t`**Simple past**, *she wrote*: an action finished at a past time, with *yesterday*, *ago*, *last week*, *in 2019*.`,
          t`**Past continuous**, *she was writing*: in progress at a past time, often cut by a simple past: *I was reading when the bell rang.*`,
          t`**Past perfect**, *she had written*: the earlier of two past actions, as the next slide shows.`,
          t`**Past perfect continuous**, *she had been writing*: going on up to a past moment: *She had been waiting for an hour when the bus came.*`,
          t`Questions and negatives of the simple past use *did* + the base form, except with *be*: *He did not go*, not *He did not went*.`,
        ],
      },
      {
        title: "The past perfect: the earlier action",
        points: [
          t`The **past perfect**, *had* + past participle, marks the earlier of two past actions: *the train had left*.`,
          t`The later action takes the simple past: *The train had left when we reached the station.*`,
          t`*By the time* + a simple past takes the past perfect in the other clause: *By the time we arrived, the film had started.*`,
          t`With *before* or *after* the order is already clear, so the simple past is also correct: *She left before I came.*`,
          t`With no later past action named or understood, use the simple past: *We won the match yesterday.*`,
          t`The past perfect also appears in *if* clauses about the past (*If I had known, I would have come*): see Conditionals.`,
        ],
        figure: {
          alt: "A time line from the past to now. Far in the past a dot is labelled the train had left; later, still before now, a second dot is labelled we reached. An arrow above runs from the first dot to the second, labelled first, then.",
          axes: "none",
          view: { x: [0, 10], y: [0, 3] },
          elements: [
            { kind: "vector", from: [0.3, 1], to: [9.7, 1], tone: "muted", step: 1 },
            { kind: "label", at: [0.9, 1], label: "past", labelAt: "s", tone: "muted", step: 1 },
            { kind: "segment", from: [8.6, 0.7], to: [8.6, 1.3], tone: "muted", step: 1 },
            { kind: "label", at: [8.6, 0.7], label: "now", labelAt: "s", step: 1 },
            { kind: "point", at: [2.5, 1], label: "the train had left", labelAt: "n", tone: "good", step: 1 },
            { kind: "point", at: [6.3, 1], label: "we reached", labelAt: "n", step: 2 },
            { kind: "vector", from: [2.8, 2], to: [6, 2], tone: "muted", step: 2 },
            { kind: "label", at: [4.4, 2], label: "first, then", labelAt: "n", tone: "muted", step: 2 },
          ],
        },
      },
      {
        title: "The four future forms",
        points: [
          t`**Simple future**, *she will write*: a future action, promise or prediction, with *tomorrow*, *next week*, *soon*.`,
          t`**Future continuous**, *she will be writing*: in progress at a future time: *At eight tomorrow I will be travelling.*`,
          t`**Future perfect**, *she will have written*: done before a future time: *By Friday I will have finished the book.*`,
          t`**Future perfect continuous**, *she will have been writing*: going on up to a future time: *By June she will have been teaching for ten years.*`,
          t`*Be going to* also speaks of the future, a plan or a sign: *Look at those clouds; it is going to rain.*`,
          t`In statements, *shall* with *I* and *we* is formal, mostly British; *will* suits every person. Offers and suggestions keep *shall*: *Shall we start?*`,
        ],
      },
      {
        title: "Present perfect or simple past",
        points: [
          t`The present perfect links a past action to now: *I have lost my key* means it is still lost.`,
          t`It is not used with a finished past time such as *yesterday*, *last night*, *ago* or *in 2019*.`,
          t`So say *I saw him yesterday*, not *I have seen him yesterday*.`,
          t`In British English, *already*, *yet*, *just* and *ever* usually go with the present perfect: *Have you eaten yet?*`,
          t`In a sentence about the finished past, the other verbs usually take past forms too: *When I saw him, he looked tired.*`,
        ],
      },
      {
        title: "Since, for and up to now",
        points: [
          t`For an action or state that began in the past and goes on now, use the present perfect or its continuous.`,
          t`**Since** takes a starting point: *since 2019*, *since Monday*, *since morning*, *since I was a child*.`,
          t`**For** takes a length of time: *for two years*, *for an hour*, *for a long time*.`,
          t`So say *I have lived here for ten years*, not *I am living here since ten years*.`,
          t`*From two years* is not standard English either; *from* needs a starting point, usually with *to*: *from 2019 to 2021*.`,
          t`After *It is two years since*, the *since* clause usually takes the simple past: *It is two years since I last saw him.*`,
        ],
      },
      {
        title: "Stative verbs: no continuous",
        points: [
          t`A **stative verb** names a state, not an action: *know*, *believe*, *belong*, *own*, *understand*, *like*, *want*, *seem*.`,
          t`Stative verbs are not normally used in the continuous: *I know the answer*, not *I am knowing the answer*.`,
          t`For a state up to now, use the present perfect, not its continuous: *I have known her since 2015.*`,
          t`Some verbs are states in one sense and actions in another: *I think it is true* (an opinion); *I am thinking about it* (an act).`,
          t`*Have* is the same: *I have a bicycle* (owning); *I am having lunch* (eating).`,
        ],
      },
      {
        title: "Time clauses about the future",
        points: [
          t`A **clause** is a group of words with its own subject and verb.`,
          t`A **time clause** begins with *when*, *as soon as*, *before*, *after* or *until*, and says when the main action happens.`,
          t`A time clause about the future takes the simple present, not *will*; the main clause keeps *will*: *When he comes, I will tell him.*`,
          t`For an action finished before the main one, the time clause may take the present perfect: *I will leave after I have eaten.*`,
          t`So not *When he will come, I will tell him*, nor *as soon as I will reach home*.`,
          t`But a clause that asks or reports a question keeps *will*: *I don't know when he will come.*`,
        ],
      },
    ],
    worked: {
      prompt: t`Fill each blank with the right form of the verb in brackets: (a) *Look! It ____ (rain) heavily.* (b) *She ____ (work) in this bank since 2019.* (c) *When we reached the hall, the film ____ (already start).* (d) *I will lend you the novel after I ____ (finish) it.*`,
      steps: [
        t`(a) *Look!* points to now, and the rain is in progress: the present continuous, *is raining*.`,
        t`(b) *Since 2019* is a starting point and she still works there: the present perfect continuous, *has been working* (*has worked* is also right).`,
        t`(c) *Already* says the film began before we reached: the earlier past action takes the past perfect, *had already started*.`,
        t`(d) *After I ...* is a time clause about the future: the simple present, *finish* (or *have finished*), never *will finish*.`,
      ],
      answer: t`(a) is raining; (b) has been working; (c) had already started; (d) finish`,
    },
    figure: {
      alt: "A time line running from the past on the left through now to the future on the right. A dot on the past side is labelled I met him. A short bar above the line, also in the past, is labelled I was reading. An arrow higher up starts at a dot in the past labelled since 2020 and ends at the now mark, labelled I have been living here.",
      axes: "none",
      view: { x: [0, 10], y: [0, 4] },
      elements: [
        { kind: "vector", from: [0.3, 1], to: [9.7, 1], tone: "muted", step: 1 },
        { kind: "label", at: [1, 1], label: "past", labelAt: "s", tone: "muted", step: 1 },
        { kind: "label", at: [9, 1], label: "future", labelAt: "s", tone: "muted", step: 1 },
        { kind: "segment", from: [6.5, 0.7], to: [6.5, 3.5], dashed: true, tone: "muted", step: 1 },
        { kind: "label", at: [6.5, 0.7], label: "now", labelAt: "s", step: 1 },
        { kind: "point", at: [2, 1], label: "I met him", labelAt: "n", step: 3 },
        { kind: "segment", from: [3.4, 2], to: [5, 2], step: 4 },
        { kind: "label", at: [4.2, 2], label: "I was reading", labelAt: "n", step: 4 },
        { kind: "vector", from: [1.2, 3], to: [6.5, 3], tone: "good", step: 6 },
        { kind: "point", at: [1.2, 3], tone: "good", step: 6 },
        { kind: "label", at: [1.2, 3], label: "since 2020", labelAt: "s", tone: "muted", step: 6 },
        { kind: "label", at: [3.85, 3], label: "I have been living here", labelAt: "n", tone: "good", step: 6 },
      ],
    },
    visualSpec: t`A drag-along time line: the student drops an action on it as a point, a span or a span up to now, and the sentence's verb changes to match.`,
  },
  misconceptions: [
    {
      id: "C02-M1",
      mistake: "Uses the present perfect (has or have + past participle) with a finished past time: yesterday, last night, ago, or a past clause such as by the time the police arrived.",
      remediation: "A finished past time takes the simple past: I saw him yesterday. The present perfect links the past to now and is not used with such time words.",
      fallback: { kind: "none" },
    },
    {
      id: "C02-M2",
      mistake: "Thinks the past perfect (had + past participle) marks any earlier, long-ago or completed action, so uses it with no later past action to measure from, even in present and future sentences.",
      remediation: "The past perfect marks the earlier of two past actions (and the past in if clauses: if I had known). With no later past action, use the simple past; for past up to now, the present perfect; in a time clause about the future, the simple present.",
      fallback: { kind: "none" },
    },
    {
      id: "C02-M3",
      mistake: "Puts will in a time clause about the future: when I will arrive.",
      remediation: "A time clause about the future takes the simple present: when I arrive. Only the main clause takes will.",
      fallback: { kind: "none" },
    },
    {
      id: "C02-M4",
      mistake: "Uses a stative verb such as know, believe or belong in a continuous form: am knowing, have been knowing.",
      remediation: "Stative verbs name states and are not normally used in the continuous. Use the simple or the perfect form: I know; I have known.",
      fallback: { kind: "none" },
    },
    {
      id: "C02-M5",
      mistake: "Uses since with a length of time: since two years, since half an hour.",
      remediation: "Since takes a starting point (since 2019, since morning); for takes a length of time (for two years, for half an hour).",
      fallback: { kind: "none" },
    },
    {
      id: "C02-M6",
      mistake: "Does not use a perfect form for an action or state that began in the past and still goes on: uses the simple present (I know her since...) or the simple past (we waited for half an hour) instead.",
      remediation: "An action or state from the past up to now takes the present perfect or the present perfect continuous: I have known her; we have been waiting.",
      fallback: { kind: "none" },
    },
    {
      id: "C02-M7",
      mistake: "Puts the earlier of two actions in the simple past whatever the sentence needs: the thieves escaped by the time the police arrived; when I arrived, I will call you.",
      remediation: "After by the time + a past verb, the earlier action takes the past perfect: had escaped. In a time clause about the future, use the simple present: when I arrive.",
      fallback: { kind: "none" },
    },
    {
      id: "C02-M8",
      mistake: "Puts the past form after did, does or do: did not arrested, don't had.",
      remediation: "Did, does and do take the base form of the verb: did not arrest, do not have.",
      fallback: { kind: "none" },
    },
    {
      id: "C02-M9",
      mistake: "Uses from with a length of time up to now: from two years.",
      remediation: "From needs a starting point and usually a to (from 2019 to 2021). A length of time up to now takes for: for two years.",
      fallback: { kind: "none" },
    },
    {
      id: "C02-M10",
      mistake: "Links by the time with the future perfect (will have + past participle) whatever the time, even in a past story.",
      remediation: "By the time + a past verb takes the past perfect: had escaped. The future perfect goes with a future time: by the time you arrive, I will have left.",
      fallback: { kind: "none" },
    },
  ],
  items: [
    {
      id: "C02-Q1",
      source: { kind: "pyqvault-practice", ref: "nda/grammar/2026 Sep b4a1bbc7" },
      stem: t`Which one of the following sentences is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "arrest" } },
      options: [
        { key: "A", text: t`The police have not arrested the accused last night.`, correct: false, misconceptionId: "C02-M1", value: "have_not_arrested" },
        { key: "B", text: t`The police did not arrested the accused last night.`, correct: false, misconceptionId: "C02-M8", value: "did_not_arrested" },
        { key: "C", text: t`The police did not arrest the accused last night.`, correct: true, value: "did_not_arrest" },
        { key: "D", text: t`The police had not arrested the accused last night.`, correct: false, misconceptionId: "C02-M2", value: "had_not_arrested" },
      ],
      solution: {
        steps: [
          t`*Last night* is a finished past time, so the verb takes the simple past.`,
          t`The negative of the simple past is *did not* + the base form: *did not arrest*, not *did not arrested*.`,
          t`*Have not arrested* is the present perfect, which does not go with *last night*; *had not arrested* needs a later past action, and there is none.`,
          t`So: *The police did not arrest the accused last night.*`,
        ],
      },
    },
    {
      id: "C02-Q2",
      source: { kind: "pyqvault-practice", ref: "nda/grammar/2026 Apr 27ef0c9a" },
      stem: t`Which one of the following sentences is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "when" } },
      options: [
        { key: "A", text: t`When I arrived, I will call you.`, correct: false, misconceptionId: "C02-M7", value: "when_arrived" },
        { key: "B", text: t`When I will arrive, I will call you.`, correct: false, misconceptionId: "C02-M3", value: "when_will_arrive" },
        { key: "C", text: t`When I had arrived, I will call you.`, correct: false, misconceptionId: "C02-M2", value: "when_had_arrived" },
        { key: "D", text: t`When I arrive, I will call you.`, correct: true, value: "when_arrive" },
      ],
      solution: {
        steps: [
          t`*When I ...* is a time clause about the future, so it takes the simple present, not *will*.`,
          t`*Had arrived* and *arrived* are past forms, but the arrival is still to come.`,
          t`So: *When I arrive, I will call you.* (*When I have arrived* would also be right.)`,
        ],
      },
    },
    {
      id: "C02-Q3",
      source: { kind: "authored" },
      stem: t`Choose the correct form for the blank: I ________ Meera since we were in Class 5, and we are still close friends.`,
      verify: { kind: "value", inputs: {  }, params: { q: "know" } },
      options: [
        { key: "A", text: t`have known`, correct: true, value: "have_known" },
        { key: "B", text: t`know`, correct: false, misconceptionId: "C02-M6", value: "know_now" },
        { key: "C", text: t`had known`, correct: false, misconceptionId: "C02-M2", value: "had_known" },
        { key: "D", text: t`have been knowing`, correct: false, misconceptionId: "C02-M4", value: "have_been_knowing" },
      ],
      solution: {
        steps: [
          t`*Since we were in Class 5* is a starting point, and the two are still friends: a state from the past up to now takes the present perfect.`,
          t`*Know* is a stative verb, so not the continuous *have been knowing*.`,
          t`*Know* alone loses the link to the past; *had known* needs a later past action, and the sentence is about now.`,
          t`So: *I have known Meera since we were in Class 5.*`,
        ],
      },
    },
    {
      id: "C02-Q4",
      source: { kind: "authored" },
      stem: t`Choose the correct words for the blank: Arjun has been learning the guitar ________.`,
      verify: { kind: "value", inputs: {  }, params: { q: "length" } },
      options: [
        { key: "A", text: t`from two years`, correct: false, misconceptionId: "C02-M9", value: "from_two_years" },
        { key: "B", text: t`since two years`, correct: false, misconceptionId: "C02-M5", value: "since_two_years" },
        { key: "C", text: t`for two years`, correct: true, value: "for_two_years" },
        { key: "D", text: t`two years ago`, correct: false, misconceptionId: "C02-M1", value: "two_years_ago" },
      ],
      solution: {
        steps: [
          t`*Two years* is a length of time, not a starting point, so it takes *for*.`,
          t`*Since* needs a starting point (*since January*), and *from two years* is not standard English.`,
          t`*Two years ago* names a finished past time, which the present perfect continuous does not take.`,
          t`So: *Arjun has been learning the guitar for two years.*`,
        ],
      },
    },
    {
      id: "C02-Q5",
      source: { kind: "authored" },
      stem: t`Choose the correct form for the blank: By the time the police arrived, the thieves ________ through the back door.`,
      verify: { kind: "value", inputs: {  }, params: { q: "bytime" } },
      options: [
        { key: "A", text: t`escaped`, correct: false, misconceptionId: "C02-M7", value: "escaped_past" },
        { key: "B", text: t`will have escaped`, correct: false, misconceptionId: "C02-M10", value: "will_have_escaped" },
        { key: "C", text: t`have escaped`, correct: false, misconceptionId: "C02-M1", value: "have_escaped" },
        { key: "D", text: t`had escaped`, correct: true, value: "had_escaped" },
      ],
      solution: {
        steps: [
          t`The thieves escaped first and the police arrived later: two past actions.`,
          t`After *by the time* + a past verb, the earlier action takes the past perfect: *had escaped*.`,
          t`*By the time* means 'before or at that moment', so the escape was complete when the police came: a perfect form, *had escaped*. *Escaped* misses this; *have escaped* is the present perfect in a past story; *will have escaped* is for a future time.`,
        ],
      },
    },
    {
      id: "C02-Q6",
      source: { kind: "pyqvault-practice", ref: "nda/grammar/2024 Sep ba71f20e" },
      stem: t`Complete the sentence correctly: I hope the bus comes soon because ...`,
      verify: { kind: "value", inputs: {  }, params: { q: "wait" } },
      options: [
        { key: "A", text: t`we have been waiting for half an hour`, correct: true, value: "have_been_waiting_for" },
        { key: "B", text: t`we have been waiting since half an hour`, correct: false, misconceptionId: "C02-M5", value: "have_been_waiting_since" },
        { key: "C", text: t`we waited for half an hour`, correct: false, misconceptionId: "C02-M6", value: "waited_for" },
        { key: "D", text: t`we had been waiting for half an hour`, correct: false, misconceptionId: "C02-M2", value: "had_been_waiting_for" },
      ],
      solution: {
        steps: [
          t`The waiting began half an hour ago and is still going on: the speaker still hopes the bus will come.`,
          t`Past up to now takes the present perfect continuous, with *for* + a length: *we have been waiting for half an hour*.`,
          t`*We waited* makes the wait finished; *had been waiting* needs a later past action; *since* needs a starting point, not a length.`,
        ],
      },
    },
  ],
};
