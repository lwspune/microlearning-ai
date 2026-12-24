import type { Concept } from "../../../types.ts";

const t = String.raw;

export const c11: Concept = {
  id: "C11",
  status: "approved",
  hook: {
    prompt: t`Two notices in a hostel: *Cadets must not use phones after 10 pm* and *Cadets need not wear caps in the mess.* Which notice leaves the cadet a choice?`,
    reveal: t`The second. *Must not* forbids an action. *Need not* only removes a duty, so a cadet may wear a cap or leave it off.`,
  },
  explanation: {
    intuition: [
      t`A **modal** is a helping verb that adds a shade of meaning: can, could, may, might, must, shall, should, will, would.`,
      t`A modal can show ability, permission, possibility, duty, advice or a sure guess from clues.`,
      t`After a modal such as can or must comes the **bare verb**, the base form with no to and no ending: she can swim.`,
      t`**Non-finite** forms do not change with the subject or tense: to go, going and gone.`,
      t`Some verbs are followed by to + verb (decide to go), others by the -ing form (avoid going).`,
      t`Common slips: an ending after a modal, to after let or make, and the wrong form after a verb.`,
    ],
    formal: [
      {
        title: "Modals take the bare verb",
        points: [
          t`A modal does not change with its subject: I can, he can, not he cans.`,
          t`The verb after it is the **bare infinitive**, the base form without to: he can speak, not he can speaks.`,
          t`The verb straight after a modal takes no -s, -ed or -ing: she must go; it could have been, not could had been.`,
          t`Ought to and used to keep their to: you ought to rest; he used to live in Delhi.`,
          t`Need and dare can act as modals in negatives and questions: you need not come; how dare he?`,
          t`As ordinary verbs they take do in negatives and questions: he needs to rest; he doesn't need to come; she didn't dare (to) speak.`,
        ],
      },
      {
        title: "What each modal means",
        points: [
          t`**Ability**: can, and could for the past: she can swim; in my younger days I could run four miles.`,
          t`**Permission**: may or can; may is more formal: may I come in?`,
          t`**Possibility**: may, might or could: it may rain today; his condition is serious, but it could be worse.`,
          t`**Duty** and **advice**: must, should, ought to: we ought to respect our elders; you should rest.`,
          t`Will marks the future or a promise; would is its past, and also makes polite requests and imagined results.`,
          t`Choose the modal by the meaning the sentence needs, not by its sound.`,
        ],
      },
      {
        title: "Must and can't: sure guesses",
        points: [
          t`Must can also make a sure guess from clues, a **deduction**: the lights are on, so someone must be at home.`,
          t`The usual negative of a sure guess is can't: that can't be Ravi; he is in Delhi.`,
          t`May, might and could make a less sure guess: Ravi may be at the library.`,
          t`Read the clue first: a strong clue takes must or can't, a weak one may or might.`,
          t`Should and ought to say what is right or expected; they do not state what the clues prove.`,
        ],
      },
      {
        title: "Must not or need not",
        points: [
          t`**Must not** forbids: you must not smoke here, so smoking is not allowed.`,
          t`**Need not** removes a duty: you need not come early, so coming early is your choice.`,
          t`Need not takes the bare verb: you need not buy, not you need not to buy.`,
          t`Don't need to and don't have to mean the same as need not: you don't have to come.`,
          t`For a past duty, use had to: yesterday we had to wait an hour.`,
        ],
      },
      {
        title: "Modals for the past",
        points: [
          t`To look back at the past, a modal takes have + past participle: should have gone, must have left.`,
          t`**Should have** or **ought to have** + past participle: the right thing was not done: you should have told me.`,
          t`**Must have** + past participle: a sure guess about the past: the platform is empty, so the train must have left.`,
          t`**Can't have** + past participle: a sure guess that it did not happen: he can't have seen us.`,
          t`**Could have** + past participle: it was possible, though it did not happen or we are not sure: you could have been hurt.`,
          t`Have never becomes had or has here: could have been, not could had been; must have, not must has.`,
        ],
        figure: {
          alt: "A time line from the past on the left to the future on the right, with a dashed mark at now. Before now, a dot is labelled the train left. At now, a label reads the platform is empty. An arrow runs back from now to the dot, labelled must have left.",
          axes: "none",
          view: { x: [0, 10], y: [0, 4] },
          elements: [
            { kind: "vector", from: [0.3, 1], to: [9.7, 1], tone: "muted", step: 1 },
            { kind: "label", at: [1, 1], label: "past", labelAt: "s", tone: "muted", step: 1 },
            { kind: "label", at: [9, 1], label: "future", labelAt: "s", tone: "muted", step: 1 },
            { kind: "segment", from: [7, 0.7], to: [7, 3.6], dashed: true, tone: "muted", step: 1 },
            { kind: "label", at: [7, 0.7], label: "now", labelAt: "s", step: 1 },
            { kind: "point", at: [2.5, 1], label: "the train left", labelAt: "n", step: 3 },
            { kind: "label", at: [7, 3.6], label: "the platform is empty", labelAt: "n", tone: "muted", step: 3 },
            { kind: "vector", from: [7, 2.4], to: [2.7, 2.4], tone: "good", step: 3 },
            { kind: "label", at: [4.85, 2.4], label: "must have left", labelAt: "n", tone: "good", step: 3 },
          ],
        },
      },
      {
        title: "The bare verb after let, make",
        points: [
          t`**Let** and **make** take an object and the bare verb: let him go; the officer made us wait.`,
          t`In the passive, make takes to: we were made to wait.`,
          t`**Help** takes the verb with or without to: help me carry it, or help me to carry it.`,
          t`**Had better** gives strong advice and takes the bare verb: you had better leave now.`,
          t`**Would rather** shows a choice and takes the bare verb: I would rather walk than wait.`,
          t`Most verbs with a person after them take to + verb: he wants me to go; she asked me to wait.`,
        ],
      },
      {
        title: "Infinitive or gerund after verbs",
        points: [
          t`An **infinitive** is to + verb; a **gerund** is a verb + -ing doing a noun's job: swimming is fun.`,
          t`These take to + verb: decide, hope, refuse, agree, plan, promise, want, expect, afford, manage.`,
          t`These take -ing: avoid, enjoy, mind, suggest, finish, deny, practise, keep, give up, can't help.`,
          t`Suggest can take a that-clause with should or the bare verb (she suggested that I (should) ask), never suggest + person + to + verb.`,
          t`A preposition takes -ing too: interested in joining, tired of waiting, before leaving.`,
          t`A person's purpose takes to + verb (I came to study); for + -ing gives a thing's use (a knife for cutting).`,
        ],
      },
      {
        title: "When to is a preposition",
        points: [
          t`In some phrases to is a preposition, not part of an infinitive, so the verb after it takes -ing.`,
          t`Learn these: look forward to, object to, be used to, get used to, with a view to, confess to.`,
          t`Test: if a noun fits after to, it is a preposition and takes -ing: look forward to the holidays, so look forward to meeting.`,
          t`**Used to** + bare verb is a past habit: he used to live in Delhi, and no longer does.`,
          t`**Be used to** + -ing means accustomed: I am used to standing in queues.`,
          t`So I used to walk is a past habit; I am used to walking says walking now feels normal.`,
        ],
      },
      {
        title: "Remember, stop, try: two meanings",
        points: [
          t`A few verbs take both forms, with a change in meaning.`,
          t`**Remember to post** the letter: you remember first, then you post it, a duty still ahead.`,
          t`**Remember posting** the letter: you posted it first, and now you recall doing so.`,
          t`Forget works the same way: I forgot to lock the door, so the door stayed unlocked.`,
          t`Stop + -ing: cease doing it (he stopped drinking tea). Stop + to: halt in order to do it (he stopped to drink tea).`,
          t`**Try to open** means make an effort; **try opening** means test it as a way to solve a problem.`,
        ],
        figure: {
          alt: "Two time lines, one above the other, each running left to right. On the upper line, labelled remember to post, the first dot is remember and the later dot is post. On the lower line, labelled remember posting, the first dot is post and the later dot is remember.",
          axes: "none",
          view: { x: [0, 10], y: [0, 5] },
          elements: [
            { kind: "vector", from: [0.5, 3.4], to: [9.5, 3.4], tone: "muted", step: 2 },
            { kind: "point", at: [2.5, 3.4], label: "1 remember", labelAt: "n", tone: "good", step: 2 },
            { kind: "point", at: [7.5, 3.4], label: "2 post", labelAt: "n", step: 2 },
            { kind: "label", at: [5, 3.4], label: "remember to post", labelAt: "s", tone: "good", step: 2 },
            { kind: "vector", from: [0.5, 1], to: [9.5, 1], tone: "muted", step: 3 },
            { kind: "point", at: [2.5, 1], label: "1 post", labelAt: "n", step: 3 },
            { kind: "point", at: [7.5, 1], label: "2 remember", labelAt: "n", tone: "good", step: 3 },
            { kind: "label", at: [5, 1], label: "remember posting", labelAt: "s", tone: "good", step: 3 },
          ],
        },
      },
      {
        title: "Gerund or participle",
        points: [
          t`An -ing word can be a gerund or a present participle; its job in the sentence decides.`,
          t`A **gerund** does a noun's job: **reading** novels improves the imagination; she enjoys **painting**.`,
          t`A **present participle** describes a noun or forms a continuous tense: the **crying** baby; he is **sleeping**.`,
          t`Test: put the act of in its place; if the sentence still makes sense, the word is a gerund.`,
          t`A **past participle** such as broken, fallen or given can describe a noun too: the broken window.`,
          t`A participle phrase opening a sentence describes its subject; one that does not dangles, as Clauses and the Correct Sentence shows.`,
        ],
      },
    ],
    worked: {
      prompt: t`Correct the sentence: *Arjun should inform us yesterday, but he avoided to answer our calls.*`,
      steps: [
        t`Yesterday puts the duty in the past, so the modal takes have + past participle: should have informed.`,
        t`Avoid takes the -ing form, not to + verb: avoided answering.`,
        t`Read the whole sentence again to check that each change fixes one rule.`,
      ],
      answer: t`Arjun should have informed us yesterday, but he avoided answering our calls.`,
    },
    visualSpec: t`A sorting board: drag verbs such as avoid, decide, enjoy and refuse into a to + verb bin or an -ing bin, then drag must not and need not onto the notice each one fits.`,
  },
  misconceptions: [
    {
      id: "C11-M1",
      mistake: "Changes the verb after a modal or used to, or the modal need itself: he can speaks, could had been, ought not to telling, he needs not hurry, used to walks.",
      remediation: "A modal never changes, and the verb after it is the bare form: he can speak, could have been, he need not hurry, he used to walk.",
      fallback: { kind: "none" },
    },
    {
      id: "C11-M2",
      mistake: "Mixes up the time of modal forms: uses modal + bare verb for a past action (ought not to tell, about what he did), or modal + have + past participle for a state that holds now.",
      remediation: "Modal + bare verb is usually about now or later (could for past ability is the exception); to look back at a single past action, use modal + have + past participle: he ought not to have told me.",
      fallback: { kind: "concept", id: "C02" },
    },
    {
      id: "C11-M3",
      mistake: "Takes must not and need not to mean the same, using must not (forbidden) where there is only no need.",
      remediation: "Must not forbids an action. Need not says it is not necessary, so the choice is yours: you need not hurry.",
      fallback: { kind: "none" },
    },
    {
      id: "C11-M4",
      mistake: "Picks a modal without reading the clue: a weak or negative guess (might not) where the clue makes a sure guess with must, or a duty word (should, ought to) for a guess.",
      remediation: "Read the clue first. A strong clue takes must, or can't for the negative; may and might are for weak guesses; should and ought to give advice, duty or what we expect, not a sure guess.",
      fallback: { kind: "none" },
    },
    {
      id: "C11-M5",
      mistake: "Uses the wrong form after a verb: to + verb after avoid, enjoy, mind, suggest or finish, or -ing after decide, hope, refuse or agree.",
      remediation: "Avoid, enjoy, mind, suggest and finish take -ing: avoids travelling. Decide, hope, refuse and agree take to + verb: decided to join.",
      fallback: { kind: "none" },
    },
    {
      id: "C11-M6",
      mistake: "Reads every to as the to of an infinitive: puts the bare verb after look forward to, object to or be used to, or puts -ing after an infinitive's to (ought not to having told).",
      remediation: "In look forward to, object to, be used to and with a view to, to is a preposition and takes -ing: object to waiting. After an infinitive's to, use the bare verb.",
      fallback: { kind: "none" },
    },
    {
      id: "C11-M7",
      mistake: "Mixes up the bare verb and to + verb: puts to after let, make, had better, would rather or the modal need (made us to run, needs not to hurry), or drops to where it is needed (stopped drink).",
      remediation: "Let, make, had better, would rather and the modals take the bare verb: made us run, need not hurry. Most other verbs take to + verb: stopped to drink.",
      fallback: { kind: "none" },
    },
    {
      id: "C11-M8",
      mistake: "Ignores the change in meaning after stop, remember, forget and try: reads stop + -ing as halting in order to do it, or the reverse.",
      remediation: "Stop + -ing means cease doing it (stop talking; he stopped drinking tea); stop + to + verb means halt in order to do it (he stopped to drink tea). Remember and forget change the same way.",
      fallback: { kind: "none" },
    },
    {
      id: "C11-M9",
      mistake: "Uses for + -ing to give a person's purpose: went to the library for borrowing a book, stopped for drinking tea.",
      remediation: "A person's purpose takes to + verb: went to the library to borrow a book. For + -ing gives a thing's use: a knife for cutting.",
      fallback: { kind: "none" },
    },
  ],
  items: [
    {
      id: "C11-Q1",
      source: { kind: "pyqvault-practice", ref: "nda/grammar/2024 Sep cbb6e7c6" },
      stem: t`Choose the part that completes the sentence correctly: Since you have been touring all day, ____.`,
      verify: { kind: "value", inputs: {  }, params: { q: "tired" } },
      options: [
        { key: "A", text: t`you must be tired`, correct: true, value: "must_be" },
        { key: "B", text: t`you ought to have been tired`, correct: false, misconceptionId: "C11-M2", value: "ought_to_have_been" },
        { key: "C", text: t`you could had been tired`, correct: false, misconceptionId: "C11-M1", value: "could_had_been" },
        { key: "D", text: t`you might not be tired`, correct: false, misconceptionId: "C11-M4", value: "might_not_be" },
      ],
      solution: {
        steps: [
          t`Touring all day is a strong clue, so a sure guess fits: must + bare verb, you must be tired.`,
          t`Could had been breaks the bare-verb rule: a modal takes have, never had.`,
          t`Ought to have been looks back at the past, and might not be goes against the clue.`,
        ],
      },
    },
    {
      id: "C11-Q2",
      source: { kind: "authored" },
      stem: t`Choose the words that fill the blank correctly: The train leaves at ten and it is only eight, so Arjun ____ hurry.`,
      verify: { kind: "value", inputs: {  }, params: { q: "need" } },
      options: [
        { key: "A", text: t`needs not`, correct: false, misconceptionId: "C11-M1", value: "needs_not" },
        { key: "B", text: t`need not`, correct: true, value: "need_not" },
        { key: "C", text: t`must not`, correct: false, misconceptionId: "C11-M3", value: "must_not" },
        { key: "D", text: t`needs not to`, correct: false, misconceptionId: "C11-M7", value: "needs_not_to" },
      ],
      solution: {
        steps: [
          t`The train is two hours away, so hurrying is not necessary: need not.`,
          t`Must not would forbid hurrying. As a modal, need takes no -s and no to: Arjun need not hurry.`,
        ],
      },
    },
    {
      id: "C11-Q3",
      source: { kind: "pyqvault-practice", ref: "nda/spotting-errors/2017 Apr f05f3629" },
      stem: t`Choose the improvement for the bold part. If none is needed, choose No improvement. He ought not to **tell** me your secret, but he did.`,
      verify: { kind: "value", inputs: {  }, params: { q: "ought" } },
      options: [
        { key: "A", text: t`telling`, correct: false, misconceptionId: "C11-M1", value: "telling" },
        { key: "B", text: t`have told`, correct: true, value: "have_told" },
        { key: "C", text: t`having told`, correct: false, misconceptionId: "C11-M6", value: "having_told" },
        { key: "D", text: t`No improvement`, correct: false, misconceptionId: "C11-M2", value: "no_improvement" },
      ],
      solution: {
        steps: [
          t`He did tell, so the sentence looks back at the past: ought not to + have + past participle.`,
          t`The to of an infinitive takes the bare verb, so telling and having told are wrong: ought not to have told.`,
          t`So: He ought not to have told me your secret, but he did.`,
        ],
      },
    },
    {
      id: "C11-Q4",
      source: { kind: "authored" },
      stem: t`Which one of the following sentences is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "patterns" } },
      options: [
        { key: "A", text: t`We look forward to meet the new commandant.`, correct: false, misconceptionId: "C11-M6", value: "forward_to_meet" },
        { key: "B", text: t`The coach made us to run ten rounds of the ground.`, correct: false, misconceptionId: "C11-M7", value: "made_us_to_run" },
        { key: "C", text: t`Meera has decided to join the NCC next year.`, correct: true, value: "decided_to_join" },
        { key: "D", text: t`Kabir always avoids to travel at night.`, correct: false, misconceptionId: "C11-M5", value: "avoids_to_travel" },
      ],
      solution: {
        steps: [
          t`Decide takes to + verb, so has decided to join is right.`,
          t`Avoid takes -ing: avoids travelling. In look forward to, to is a preposition: look forward to meeting.`,
          t`Make takes the bare verb: the coach made us run.`,
        ],
      },
    },
    {
      id: "C11-Q5",
      source: { kind: "authored" },
      stem: t`Choose the words that fill the blank correctly: The driver felt sleepy, so he stopped ____ tea at a roadside stall.`,
      verify: { kind: "value", inputs: {  }, params: { q: "stop" } },
      options: [
        { key: "A", text: t`to drink`, correct: true, value: "to_drink" },
        { key: "B", text: t`for drinking`, correct: false, misconceptionId: "C11-M9", value: "for_drinking" },
        { key: "C", text: t`drink`, correct: false, misconceptionId: "C11-M7", value: "drink" },
        { key: "D", text: t`drinking`, correct: false, misconceptionId: "C11-M8", value: "drinking" },
      ],
      solution: {
        steps: [
          t`He halted in order to drink tea, so the purpose takes to + verb: stopped to drink tea.`,
          t`Stopped drinking would mean he gave up tea. Drink needs its to here, and a person's purpose never takes for + -ing.`,
        ],
      },
    },
    {
      id: "C11-Q6",
      source: { kind: "authored" },
      stem: t`Which one of the following sentences is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "used" } },
      options: [
        { key: "A", text: t`The cadets object to wait in long queues at the canteen.`, correct: false, misconceptionId: "C11-M6", value: "object_to_wait" },
        { key: "B", text: t`My grandfather used to walks five kilometres every morning.`, correct: false, misconceptionId: "C11-M1", value: "used_to_walks" },
        { key: "C", text: t`Ravi went to the library for borrowing a book on the Marathas.`, correct: false, misconceptionId: "C11-M9", value: "for_borrowing" },
        { key: "D", text: t`After ten years in the army, Neha is used to waking up at five.`, correct: true, value: "used_to_waking" },
      ],
      solution: {
        steps: [
          t`Be used to means accustomed, and its to is a preposition: is used to waking up is right.`,
          t`Object to takes -ing too: object to waiting. Used to, a past habit, takes the bare verb: used to walk.`,
          t`A person's purpose takes to + verb: went to the library to borrow a book.`,
        ],
      },
    },
  ],
};
