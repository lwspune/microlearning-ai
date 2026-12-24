import type { Concept } from "../../../types.ts";

const t = String.raw;

export const c10: Concept = {
  id: "C10",
  status: "approved",
  hook: {
    prompt: t`On Monday Ravi says, "I will come here tomorrow." On Friday you tell a friend, *Ravi said that he will come here tomorrow.* Why does that mislead?`,
    reveal: t`To your friend, tomorrow now means Saturday, but Ravi meant Tuesday, and here was his place, not yours. Report from your own day: *Ravi said that he would come there the next day.*`,
  },
  explanation: {
    intuition: [
      t`**Direct speech** gives a speaker's exact words inside inverted commas: Ravi said, "I am tired."`,
      t`**Indirect speech**, or reported speech, gives the sense in your own words, with no inverted commas: Ravi said that he was tired.`,
      t`The **reporting verb** (said, told, asked) introduces the words; the words themselves are the **reported speech**.`,
      t`You report later and as yourself, so the speaker's I, you, now and here are retold from your side.`,
      t`After a past reporting verb the tenses step back once; a question takes statement word order, and a command a to-infinitive.`,
      t`Common slips: an unshifted tense, an unchanged pronoun or time word, question word order and the wrong reporting verb.`,
    ],
    formal: [
      {
        title: "Reporting verbs and their patterns",
        points: [
          t`With no listener named, use said with a that-clause: Ravi said that he was tired.`,
          t`Said to with a listener becomes told with the listener: Ravi said to me becomes Ravi told me.`,
          t`Told takes its listener when it reports words: he told me that he was tired, not he told that.`,
          t`A question is reported with asked, enquired or wanted to know; a command with told, ordered or requested.`,
          t`An exclamation is reported with exclaimed and the feeling it shows: exclaimed with joy, with sorrow.`,
          t`That joins a reported statement and may be dropped after said: he said he was tired.`,
        ],
      },
      {
        title: "Shifting the tense back",
        points: [
          t`After a past reporting verb, each tense moves one step back: "I have finished," said Anu becomes Anu said that she had finished.`,
          t`is, am → was; are → were; is doing → was doing: she said that she was waiting.`,
          t`did, has done → had done; was, were → had been; was doing, has been doing → had been doing.`,
          t`will → would (shall usually → would too); can → could; may → might.`,
          t`Had done, would, could, might and should have no form further back, so they stay as they are.`,
          t`In speech a past simple often stays (she said she was ill); exam keys shift it to had done.`,
        ],
      },
      {
        title: "When the tense stays",
        points: [
          t`A reporting verb in the present or future (says, will say) keeps the speaker's tense: Meena says that she is busy.`,
          t`Compare: Meena said that she was busy, but Meena says that she is busy.`,
          t`A **universal truth**, true at all times, keeps its present tense: the teacher said that the earth moves round the sun.`,
          t`In modern usage a fact that is still true may also keep its tense: he said that he lives in Pune.`,
          t`Exam keys usually shift such a fact, so shift it unless it is a universal truth.`,
        ],
      },
      {
        title: "Pronouns follow the people",
        points: [
          t`I, we and my follow the speaker: "I have lost my pen," said Kavya becomes Kavya said that she had lost her pen.`,
          t`You and your follow the listener: "You can take my pen," Kavya said to me becomes Kavya told me that I could take her pen.`,
          t`He, she, it and they usually stay as they are: "She is late," he said becomes he said that she was late.`,
          t`When you report your own words, I stays I: I said that I was ready.`,
          t`Possessives change with their pronouns: my may become her, your may become my, our may become their.`,
        ],
      },
      {
        title: "Words of time and place",
        points: [
          t`Words of time and place belong to the speaker's moment, so a later report retells them from the reporter's.`,
          t`Tomorrow becomes the next day, and yesterday the day before: both counted from the day the speaker spoke.`,
          t`Today becomes that day, and tonight becomes that night.`,
          t`Now becomes then, ago becomes before, and last week becomes the week before.`,
          t`Here becomes there, this becomes that, and these becomes those.`,
          t`A report made the same day in the same place may keep them; exam items assume a later report, so change them unless told otherwise.`,
        ],
        figure: {
          alt: "A line of days: Sun, Mon, Tue, a gap, then Fri. Ravi speaks on Mon; you report on Fri. Then Sun, Ravi's yesterday, is marked the day before, and Tue, his tomorrow, the next day: both are counted from the day Ravi spoke, not from the day you report.",
          axes: "none",
          view: { x: [0, 10], y: [0, 3.2] },
          elements: [
            { kind: "segment", from: [0.4, 1], to: [6.4, 1], tone: "muted", step: 1 },
            { kind: "segment", from: [7.2, 1], to: [9.6, 1], tone: "muted", step: 1 },
            { kind: "label", at: [6.8, 1], label: "…", tone: "muted", step: 1 },
            { kind: "label", at: [1.8, 1], label: "Sun", labelAt: "s", tone: "muted", step: 1 },
            { kind: "label", at: [3.6, 1], label: "Mon", labelAt: "s", tone: "muted", step: 1 },
            { kind: "label", at: [5.4, 1], label: "Tue", labelAt: "s", tone: "muted", step: 1 },
            { kind: "label", at: [8.4, 1], label: "Fri", labelAt: "s", tone: "muted", step: 1 },
            { kind: "point", at: [3.6, 1], step: 1 },
            { kind: "segment", from: [3.6, 1], to: [3.6, 2.3], dashed: true, tone: "muted", step: 1 },
            { kind: "label", at: [3.6, 2.3], label: "Ravi speaks", labelAt: "n", step: 1 },
            { kind: "point", at: [8.4, 1], label: "you report", labelAt: "n", tone: "good", step: 1 },
            { kind: "point", at: [1.8, 1], label: "the day before", labelAt: "n", tone: "good", step: 2 },
            { kind: "point", at: [5.4, 1], label: "the next day", labelAt: "n", tone: "good", step: 2 },
            { kind: "label", at: [1.8, 1.55], label: "his yesterday", labelAt: "n", tone: "muted", step: 2 },
            { kind: "label", at: [5.4, 1.55], label: "his tomorrow", labelAt: "n", tone: "muted", step: 2 },
          ],
        },
      },
      {
        title: "Reporting questions",
        points: [
          t`A question is reported with asked, enquired or wanted to know; said to becomes asked.`,
          t`A **yes/no question**, one answered yes or no, takes if or whether: he asked me if I was ready.`,
          t`A **wh-question** (who, what, where, why, how) keeps its wh-word: he asked me where I lived.`,
          t`Use statement word order, the subject before its verb: asked where I lived, not asked where did I live.`,
          t`The helper do, does or did drops out; in a negative it stays with not: he asked why I did not work hard.`,
          t`Put no that before if, whether or the wh-word, and end the reported question with a full stop.`,
        ],
      },
      {
        title: "Commands and requests",
        points: [
          t`A **command** or **request** becomes a reporting verb, the listener and a to-infinitive: told him to sit.`,
          t`An order takes told, ordered or commanded: "Stand up," the officer said to us becomes the officer ordered us to stand up.`,
          t`Please marks a request: drop please and use requested: she requested me to wait.`,
          t`A negative command takes not before to: "Do not shout" becomes he told us not to shout.`,
          t`Advice takes advised: "Rest well," the doctor said to Arjun becomes the doctor advised Arjun to rest well.`,
          t`Let us marks a suggestion: "Let us play chess," Raj said to us becomes Raj suggested to us that we should play chess.`,
        ],
      },
      {
        title: "Exclamations and wishes",
        points: [
          t`An **exclamation** becomes exclaimed, with the feeling it shows, and a that-clause in statement form.`,
          t`What a and how become very: "What a fine shot!" becomes he exclaimed with joy that it was a very fine shot.`,
          t`Alas shows sorrow: "Alas! I have failed" becomes he exclaimed with sorrow that he had failed.`,
          t`Bravo praises: "Bravo! You have won" becomes he applauded her, saying that she had won.`,
          t`A **wish** or **prayer** takes wished or prayed: "May God bless you!" becomes she prayed that God might bless him.`,
          t`A greeting takes wished: Ravi said to the teacher, "Good morning" becomes Ravi wished the teacher good morning.`,
        ],
      },
    ],
    worked: {
      prompt: t`Report in indirect speech: Priya said to me, "I have lost my watch. Will you help me find it tomorrow?"`,
      steps: [
        t`The first part is a statement told to me, so said to me becomes told me that.`,
        t`I becomes she and my becomes her; have lost steps back to had lost, by the shift table: $$\begin{array}{l|l} \text{is, is doing} & \text{was, was doing} \\ \text{did, has done} & \text{had done} \\ \text{was, were} & \text{had been} \\ \text{will} & \text{would} \\ \text{can} & \text{could} \\ \text{may} & \text{might} \end{array}$$`,
        t`The second part is a yes/no question: asked me if, in statement word order.`,
        t`You becomes I, me becomes her, will becomes would, and tomorrow becomes the next day.`,
      ],
      answer: t`Priya told me that she had lost her watch and asked me if I would help her find it the next day.`,
    },
    visualSpec: t`A conversion board: drag the speaker's words through four gates, tense, pronoun, time word and sentence type, and watch each change appear in the reported sentence.`,
  },
  misconceptions: [
    {
      id: "C10-M1",
      mistake: "Keeps the speaker's tense after a past reporting verb: said that it is, said that she can, said that they have had.",
      remediation: "After said, told or asked, step each tense back once: is becomes was, can becomes could, has done becomes had done.",
      fallback: { kind: "none" },
    },
    {
      id: "C10-M2",
      mistake: "Shifts the tense where it stays: after a reporting verb in the present (says) or in a universal truth.",
      remediation: "Shift only after a past reporting verb. After says or will say, and in a universal truth, the speaker's tense stays: Rohan says that he is preparing.",
      fallback: { kind: "none" },
    },
    {
      id: "C10-M3",
      mistake: "Keeps the speaker's words of time and place: today, tomorrow, last week, here and this stay as spoken.",
      remediation: "Retell time and place from the reporter's side: today becomes that day, tomorrow the next day, last week the week before, here there.",
      fallback: { kind: "none" },
    },
    {
      id: "C10-M4",
      mistake: "Copies the speaker's pronouns (I, we, you, my, your) into the report unchanged, often with the time words too.",
      remediation: "Change the pronouns to fit the people: I and we follow the speaker, you follows the listener. Then retell time words such as today and tomorrow.",
      fallback: { kind: "none" },
    },
    {
      id: "C10-M5",
      mistake: "Keeps question word order in a reported question: asked where had she been, asked could I.",
      remediation: "A reported question is a statement in form: the subject comes before the verb. Asked where she had been, asked if I could.",
      fallback: { kind: "none" },
    },
    {
      id: "C10-M6",
      mistake: "Reports a yes/no question with that, or without if or whether: asked me that I could.",
      remediation: "A yes/no question is reported with if or whether, and no that: asked me if I could lend her my bicycle.",
      fallback: { kind: "none" },
    },
    {
      id: "C10-M7",
      mistake: "Picks a reporting verb that does not fit the sentence or its pattern: told for a question, asked for an exclamation, said with a bare listener, told without one.",
      remediation: "Fit the verb to the sentence: said or told for a statement, asked for a question, told or requested for a command. Said needs to before a listener (said to me); told takes the listener itself.",
      fallback: { kind: "none" },
    },
    {
      id: "C10-M8",
      mistake: "Reports a request or command as a that-clause, keeping please, the imperative and often the speaker's your: requested them that please do not leave your seats.",
      remediation: "A command or request takes the listener and a to-infinitive, with please dropped: requested them not to leave, and your becomes their.",
      fallback: { kind: "none" },
    },
    {
      id: "C10-M9",
      mistake: "Keeps the exclamation's form after that: exclaimed that what a fine day it was.",
      remediation: "After exclaimed, write a plain statement: What a becomes very or great. Exclaimed with joy that it was a very fine day, and is steps back to was.",
      fallback: { kind: "none" },
    },
  ],
  items: [
    {
      id: "C10-Q1",
      source: { kind: "pyqvault-practice", ref: "nda/grammar/2025 Sep 242dec37" },
      stem: t`Choose the correct indirect speech of the sentence, reported a few days later: Ayushi said to the group, "We have had enough of suffering today. It is time to march forward."`,
      verify: { kind: "value", inputs: {  }, params: { q: "statement" } },
      options: [
        { key: "A", text: t`Ayushi told the group that they have had enough of suffering that day and that it is time to march forward.`, correct: false, misconceptionId: "C10-M1", value: "have_had_is" },
        { key: "B", text: t`Ayushi told the group that they had had enough of suffering today and that it was time to march forward.`, correct: false, misconceptionId: "C10-M3", value: "had_had_today" },
        { key: "C", text: t`Ayushi told the group that we had had enough of suffering today and that it was time to march forward.`, correct: false, misconceptionId: "C10-M4", value: "we_today" },
        { key: "D", text: t`Ayushi told the group that they had had enough of suffering that day and that it was time to march forward.`, correct: true, value: "they_had_had_that_day" },
      ],
      solution: {
        steps: [
          t`Said to the group becomes told the group; we becomes they.`,
          t`Have had steps back to had had, and is to was.`,
          t`Today becomes that day. So: told the group that they had had enough of suffering that day and that it was time to march forward.`,
        ],
      },
    },
    {
      id: "C10-Q2",
      source: { kind: "pyqvault-practice", ref: "nda/grammar/2025 Sep 33d5be13" },
      stem: t`Choose the correct indirect speech of the sentence, reported a few days later: "Where were you last week?" Alok asked Sheela.`,
      verify: { kind: "value", inputs: {  }, params: { q: "where" } },
      options: [
        { key: "A", text: t`Alok asked Sheela where she had been the week before.`, correct: true, value: "asked_where_she_had_been" },
        { key: "B", text: t`Alok asked Sheela where had she been the week before.`, correct: false, misconceptionId: "C10-M5", value: "where_had_she_been" },
        { key: "C", text: t`Alok asked Sheela where she had been last week.`, correct: false, misconceptionId: "C10-M3", value: "last_week_kept" },
        { key: "D", text: t`Alok asked Sheela where you had been last week.`, correct: false, misconceptionId: "C10-M4", value: "you_last_week" },
      ],
      solution: {
        steps: [
          t`It is a wh-question, so it takes asked and keeps where, in statement word order: where she had been.`,
          t`Were steps back to had been.`,
          t`Last week is retold as the week before, and you as she, for Sheela.`,
        ],
      },
    },
    {
      id: "C10-Q3",
      source: { kind: "authored" },
      stem: t`Choose the correct indirect speech of the sentence, reported a few days later: Meera said to me, "Can you lend me your bicycle tomorrow?"`,
      verify: { kind: "value", inputs: {  }, params: { q: "yes_no" } },
      options: [
        { key: "A", text: t`Meera asked me if you could lend me your bicycle tomorrow.`, correct: false, misconceptionId: "C10-M4", value: "if_you_could_lend_me" },
        { key: "B", text: t`Meera asked me if I could lend her my bicycle the next day.`, correct: true, value: "if_i_could_lend_her" },
        { key: "C", text: t`Meera asked me that I could lend her my bicycle the next day.`, correct: false, misconceptionId: "C10-M6", value: "that_i_could" },
        { key: "D", text: t`Meera asked me if I could lend her my bicycle tomorrow.`, correct: false, misconceptionId: "C10-M3", value: "if_i_could_tomorrow" },
      ],
      solution: {
        steps: [
          t`It is a yes/no question, so it takes asked me if, with no that.`,
          t`You becomes I and me becomes her; can steps back to could.`,
          t`Tomorrow becomes the next day. So: Meera asked me if I could lend her my bicycle the next day.`,
        ],
      },
    },
    {
      id: "C10-Q4",
      source: { kind: "authored" },
      stem: t`Choose the correct indirect speech of the sentence: The pilot said to the passengers, "Please do not leave your seats."`,
      verify: { kind: "value", inputs: {  }, params: { q: "request" } },
      options: [
        { key: "A", text: t`The pilot said the passengers not to leave their seats.`, correct: false, misconceptionId: "C10-M7", value: "said_the_passengers" },
        { key: "B", text: t`The pilot requested the passengers not to leave your seats.`, correct: false, misconceptionId: "C10-M4", value: "not_to_leave_your" },
        { key: "C", text: t`The pilot requested the passengers not to leave their seats.`, correct: true, value: "requested_not_to_leave" },
        { key: "D", text: t`The pilot requested the passengers that please do not leave your seats.`, correct: false, misconceptionId: "C10-M8", value: "that_please_do_not" },
      ],
      solution: {
        steps: [
          t`Please marks a request: requested the passengers, with please dropped.`,
          t`A negative request takes not to: not to leave. Your becomes their, for the passengers.`,
          t`Said cannot take a listener and a to-infinitive; a request needs requested. So: the pilot requested the passengers not to leave their seats.`,
        ],
      },
    },
    {
      id: "C10-Q5",
      source: { kind: "authored" },
      stem: t`Choose the correct indirect speech of the sentence: Asha said, "What a beautiful sunset this is!"`,
      verify: { kind: "value", inputs: {  }, params: { q: "exclaim" } },
      options: [
        { key: "A", text: t`Asha exclaimed with joy that what a beautiful sunset it is.`, correct: false, misconceptionId: "C10-M9", value: "that_what_a" },
        { key: "B", text: t`Asha exclaimed with joy that it is a very beautiful sunset.`, correct: false, misconceptionId: "C10-M1", value: "it_is_very" },
        { key: "C", text: t`Asha asked whether it was a very beautiful sunset.`, correct: false, misconceptionId: "C10-M7", value: "asked_whether" },
        { key: "D", text: t`Asha exclaimed with joy that it was a very beautiful sunset.`, correct: true, value: "exclaimed_very_beautiful_was" },
      ],
      solution: {
        steps: [
          t`An exclamation takes exclaimed and its feeling: exclaimed with joy that.`,
          t`What a becomes very, in statement form: it was a very beautiful sunset, with is stepped back to was.`,
          t`Asked whether would turn the exclamation into a question. So: Asha exclaimed with joy that it was a very beautiful sunset.`,
        ],
      },
    },
    {
      id: "C10-Q6",
      source: { kind: "authored" },
      stem: t`Choose the correct indirect speech of the sentence: Rohan says, "I am preparing for the NDA exam."`,
      verify: { kind: "value", inputs: {  }, params: { q: "says" } },
      options: [
        { key: "A", text: t`Rohan says that he was preparing for the NDA exam.`, correct: false, misconceptionId: "C10-M2", value: "says_he_was" },
        { key: "B", text: t`Rohan says that he is preparing for the NDA exam.`, correct: true, value: "says_he_is" },
        { key: "C", text: t`Rohan says that I am preparing for the NDA exam.`, correct: false, misconceptionId: "C10-M4", value: "says_i_am" },
        { key: "D", text: t`Rohan told that he was preparing for the NDA exam.`, correct: false, misconceptionId: "C10-M7", value: "told_that" },
      ],
      solution: {
        steps: [
          t`The reporting verb says is in the present, so the tense stays: is preparing.`,
          t`I becomes he, for Rohan.`,
          t`Told needs a listener, and the reporting verb here is says, so the tense stays.`,
        ],
      },
    },
  ],
};
