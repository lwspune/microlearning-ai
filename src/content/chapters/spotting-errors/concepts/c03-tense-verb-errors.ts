import type { Concept } from "../../../types.ts";

const t = String.raw;

export const c03: Concept = {
  id: "C03",
  status: "approved",
  hook: {
    prompt: t`NDA 2022 gave: *(a) If you have asked me (b) for the truth I would have told (c) you at that time. (d) No error*. Many students mark (b), since *would have* looks odd. Which part is wrong?`,
    reveal: t`(a). *I would have told you at that time* is the right main clause for an unreal past, so it sets the pattern, and the if-clause must match it: *If you had asked me*. Find the part that sets the tense first, then the verb that breaks it.`,
  },
  explanation: {
    intuition: [
      t`A **tense error** is a verb whose time clashes with something else in the sentence.`,
      t`The clash is with a **tense setter**: a time word, a fixed pattern such as *if* or *hardly*, or another verb.`,
      t`So find the setter first, then test each verb against it.`,
      t`A **verb form error** is a wrong shape of the verb itself: *has went*, *did not knew*, *to prayed*.`,
      t`Look at the word before the verb: *have*, *did* and *to* each demand one form; *was* takes the *-ing* form or past participle.`,
      t`The setter is usually right: mark the part with the verb that breaks it.`,
    ],
    formal: [
      {
        title: "Find the tense setter",
        points: [
          t`Scan the sentence for its setter before you judge any verb.`,
          t`*Yesterday*, *ago*, *last week* and *in 2019* set the simple past: *has met … two years ago* is an error.`,
          t`*Since* or *for* with a time up to now sets the present perfect or its continuous: *is irrigating since morning* should be *has been irrigating*.`,
          t`*By the time* + a simple past sets the past perfect in the other clause: *the film has started* there is an error.`,
          t`A past main verb such as *said*, *knew* or *told* usually pulls the next clause into the past.`,
          t`Then mark the part with the verb that breaks the setter; the setter itself is usually right.`,
        ],
      },
      {
        title: "More clashes with time words",
        points: [
          t`*For ten years* with *am learning* is an error: *I have been learning English for ten years*.`,
          t`A time or if-clause about the future takes a present tense: *as soon as I find* (or *have found*) *a job*, not *I shall find*.`,
          t`*Already* in a present sentence usually takes the present perfect; in a past story, the past perfect: *the bus had already left*.`,
          t`*Look!* or *now* with an action verb sets the present continuous: *Look! The boy over there is wearing your sweater.*`,
          t`For a starting point in the past, the *since* clause takes the simple past: *since they moved to Pune* is correct.`,
        ],
      },
      {
        title: "Before and after: both correct",
        points: [
          t`After *before*, *after* and *as soon as*, the order of the two past actions is already clear.`,
          t`So the simple past and the past perfect are both correct there: *She left before I came*; *She had left before I came*.`,
          t`*After he finished* and *after he had finished* are both right.`,
          t`So do not mark either form as the error for its tense; look for the fault in another part.`,
          t`*By the time* is different: its other clause takes the past perfect.`,
        ],
      },
      {
        title: "The form after a helper",
        points: [
          t`A **helper** is the small word before a verb (*do*, *have*, *be*, a modal such as *will*, or *to*); it fixes the verb's form.`,
          t`After *do*, *does* or *did*, the base form: *did not go*, *does not know*, *don't have to*.`,
          t`After *have*, *has* or *had*, the past participle: *has gone*, *had broken*, *had eaten*.`,
          t`After *be* in the passive, the past participle: *was bitten*, *was taken*, *would be built*.`,
          t`After a modal and the *to* of an infinitive, the base form: *will be*, *to pray*, *to deliver*.`,
          t`So *has went*, *had broke*, *was bit* and *have has* are errors: test the word right after each helper.`,
        ],
      },
      {
        title: "Irregular pairs NDA asks",
        points: [
          t`**Lie** (rest) goes *lie*, *lay*, *lain*, with no object: *Tired, he lay down.* (*Lie*, tell an untruth, goes *lied*.)`,
          t`**Lay** (put down) goes *lay*, *laid*, *laid*, with an object: *She laid the book on the desk.*`,
          t`**Rise** (go up) goes *rise*, *rose*, *risen*, with no object: *Prices have risen.*`,
          t`**Raise** (lift something) goes *raise*, *raised*, *raised*, with an object: *They raised the flag.*`,
          t`**Hang** a thing goes *hung*: *the picture was hung*. Hang a person (kill by rope) goes *hanged*.`,
          t`Quick test: with an object it is *lay* (*laid*) or *raise*; with none, *lie* (past *lay*, as in *he lay down*) or *rise*.`,
        ],
      },
      {
        title: "States are not continuous",
        points: [
          t`A **stative verb** names a state, not an action: *know*, *own*, *understand*, *believe*, *belong*, *want*.`,
          t`In a spotting item, a stative verb with *-ing* is usually the error: *he is owning* should be *he owns*.`,
          t`For a state up to now, use the present perfect, not its continuous: *I have known her for years*.`,
          t`*She said that she was understanding his view* should be *she understood*.`,
          t`But *think* and *have* can name actions: *I am thinking about it* and *we are having lunch* are correct.`,
          t`*Belong*, *seem* and *contain* follow the rule too: *this bag belongs to me*, not *is belonging*.`,
        ],
      },
      {
        title: "If-clauses and reported verbs",
        points: [
          t`In the usual pattern, *will* and *would* go in the main clause, not the if-clause: *If Ramesh is promoted, he will get more.*`,
          t`*If* + past usually takes *would*, and past perfect *would have*; a mix works too: *If I had taken the job, I'd be here now.*`,
          t`So *If you were to come, it will be* is an error: *were to* goes with *would*.`,
          t`A past reporting verb usually pulls its clause back: *He said that he would come*, not *will come*.`,
          t`*She knew that the train had left*, not *has left*.`,
          t`A universal truth stays present: *The teacher said that the earth is round* is correct.`,
        ],
      },
      {
        title: "Hardly and no sooner",
        points: [
          t`*Hardly* and *scarcely* pair with *when*: *Hardly had I sat down when the phone rang.*`,
          t`*No sooner* pairs with *than*, as in a comparison: *No sooner had I spoken than he left.*`,
          t`Opening a sentence, both usually take the past perfect with the order turned round: *had* before the subject.`,
          t`The second clause takes the simple past: *when the phone rang*, *than he left*.`,
          t`So *No sooner I had spoken* (the order) and *Hardly had I sat down than* (the pair) are errors.`,
        ],
      },
    ],
    worked: {
      prompt: t`Find the error, if any: (a) By the time the ambulance arrived, (b) the injured man has been taken (c) to hospital by his friends. (d) No error`,
      steps: [
        t`Find the setter: *by the time* + the simple past *arrived* sets the past perfect in the other clause.`,
        t`Test the verbs: *arrived* fits; *has been taken* is the present perfect, which breaks the setter.`,
        t`Check the form: *been taken* is right after a helper, so only the tense is wrong: *had been taken*.`,
        t`*To hospital by his friends* has no verb and is correct British English. So the error is in (b).`,
      ],
      answer: t`(b): By the time the ambulance arrived, the injured man had been taken to hospital by his friends.`,
    },
    visualSpec: t`A sentence in three tiles: tap the tense setter to light it, then each verb turns green or red as it fits the setter or breaks it.`,
  },
  misconceptions: [
    {
      id: "C03-M1",
      mistake: "Blames a correct part that sets the pattern (a past main clause such as I did not know, the main clause of a condition, an opening hardly had) instead of the part whose verb breaks it.",
      remediation: "The setter is usually right. Keep it, and mark the part whose verb does not fit it.",
      fallback: { kind: "concept", id: "C01" },
    },
    {
      id: "C03-M2",
      mistake: "Uses a stative verb (know, own, understand) in a continuous form and sees no error: has been knowing, is owning.",
      remediation: "Stative verbs name states, so they are not normally continuous: has known, owns, understood.",
      fallback: { kind: "ext", topic: "stative verbs" },
    },
    {
      id: "C03-M3",
      mistake: "Thinks the past perfect is wrong after before or after, so marks a correct after the court had rejected.",
      remediation: "After before and after, the simple past and the past perfect are both correct, so neither is an error there.",
      fallback: { kind: "ext", topic: "the past perfect" },
    },
    {
      id: "C03-M4",
      mistake: "Thinks the earlier of two past actions must always take the past perfect, so marks a correct simple past after when, before, after or as soon as (as soon as the rain stopped, when you came).",
      remediation: "A simple past after when, before, after or as soon as is usually correct. The past perfect is needed with by the time, and for an earlier action reported after a past verb: she knew the train had left.",
      fallback: { kind: "ext", topic: "the past perfect" },
    },
    {
      id: "C03-M5",
      mistake: "Uses the wrong verb form after a helping verb (the past after did, has went, had ate, have has), or marks a correct participle such as begun as wrong.",
      remediation: "Do, does and did take the base form: did not go. Have, has and had take the past participle: has gone, had begun, wouldn't have had.",
      fallback: { kind: "ext", topic: "verb forms" },
    },
    {
      id: "C03-M6",
      mistake: "Mixes the irregular pairs NDA asks (hang and hanged, rise and raise, lie and lay): thinks hang always goes hung, or that rise goes raised, so marks a correct was hanged or had risen.",
      remediation: "A person executed was hanged; a picture was hung. Rise (go up) goes rose, risen; raise (lift something) goes raised.",
      fallback: { kind: "ext", topic: "irregular verbs" },
    },
    {
      id: "C03-M7",
      mistake: "Puts will or would in an if-clause or a time clause about the future (if she would have driven, when she will reach), so marks the correct present or past perfect there.",
      remediation: "An if-clause or a time clause takes the present (when she reaches) or the past perfect (if she had driven); will and would go in the main clause.",
      fallback: { kind: "ext", topic: "conditionals" },
    },
    {
      id: "C03-M8",
      mistake: "Keeps the present tense in a clause after a past main verb (I did not know that you have left) and sees no error.",
      remediation: "A past main verb usually pulls its clause into the past: she knew that the train had left; he said he would come. A universal truth or a habitual fact stays present: the teacher said that the earth is round.",
      fallback: { kind: "ext", topic: "sequence of tenses" },
    },
    {
      id: "C03-M9",
      mistake: "Pairs hardly or scarcely with than, or no sooner with when, and sees no error.",
      remediation: "Hardly and scarcely take when; no sooner takes than: Hardly had I sat down when the phone rang.",
      fallback: { kind: "ext", topic: "hardly and no sooner" },
    },
    {
      id: "C03-M10",
      mistake: "Thinks every verb in a sentence must share one tense, so wants the present perfect in a since clause too (since they have been in Class 6) or marks a correct change of time (was hanged … is now a museum).",
      remediation: "Each verb follows its own time: since they were in Class 6 marks a start in the past, and a fort that is a museum today takes is.",
      fallback: { kind: "ext", topic: "tenses" },
    },
  ],
  items: [
    {
      id: "C03-Q1",
      source: { kind: "authored" },
      stem: t`Find the part of the sentence that has an error. If there is none, choose No error. (a) Ananya has been knowing Kabir (b) since they were in Class 6, (c) and she will call him when she reaches Delhi.`,
      verify: { kind: "value", inputs: {  }, params: { q: "knowing" } },
      options: [
        { key: "A", text: t`(a) Ananya has been knowing Kabir`, correct: true, value: "part_a" },
        { key: "B", text: t`(b) since they were in Class 6,`, correct: false, misconceptionId: "C03-M10", value: "part_b" },
        { key: "C", text: t`(c) and she will call him when she reaches Delhi.`, correct: false, misconceptionId: "C03-M7", value: "part_c" },
        { key: "D", text: t`No error`, correct: false, misconceptionId: "C03-M2", value: "no_error" },
      ],
      solution: {
        steps: [
          t`*Know* is a stative verb, so it is not used in the continuous: Ananya *has known* Kabir.`,
          t`*Since they were in Class 6* is right: the *since* clause takes the simple past for the starting point.`,
          t`*When she reaches Delhi* is a time clause about the future, so the simple present is right. The error is *has been knowing*.`,
        ],
      },
    },
    {
      id: "C03-Q2",
      source: { kind: "pyqvault-practice", ref: "nda/spotting-errors/2023 Apr d785f5da" },
      stem: t`Find the part of the sentence that has an error. If there is none, choose No error. (a) She wouldn't have (b) has an accident, (c) if she had driven carefully.`,
      verify: { kind: "value", inputs: {  }, params: { q: "accident" } },
      options: [
        { key: "A", text: t`(a) She wouldn't have`, correct: false, misconceptionId: "C03-M1", value: "part_a" },
        { key: "B", text: t`(b) has an accident,`, correct: true, value: "part_b" },
        { key: "C", text: t`(c) if she had driven carefully.`, correct: false, misconceptionId: "C03-M7", value: "part_c" },
        { key: "D", text: t`No error`, correct: false, misconceptionId: "C03-M5", value: "no_error" },
      ],
      solution: {
        steps: [
          t`*Wouldn't have* needs the past participle after it: *wouldn't have had an accident*, not *has*.`,
          t`*If she had driven carefully* is the right if-clause for an unreal past, and *wouldn't have* rightly sits in the main clause.`,
          t`So the error is *has an accident*.`,
        ],
      },
    },
    {
      id: "C03-Q3",
      source: { kind: "pyqvault-practice", ref: "nda/spotting-errors/practice aeec09c9" },
      stem: t`Find the part of the sentence that has an error. If there is none, choose No error. (a) I did not know (b) that you have left your handbag in our office (c) when you came to see me last Friday.`,
      verify: { kind: "value", inputs: {  }, params: { q: "handbag" } },
      options: [
        { key: "A", text: t`(a) I did not know`, correct: false, misconceptionId: "C03-M1", value: "part_a" },
        { key: "B", text: t`(b) that you have left your handbag in our office`, correct: true, value: "part_b" },
        { key: "C", text: t`(c) when you came to see me last Friday.`, correct: false, misconceptionId: "C03-M4", value: "part_c" },
        { key: "D", text: t`No error`, correct: false, misconceptionId: "C03-M8", value: "no_error" },
      ],
      solution: {
        steps: [
          t`The setter is the past main verb *did not know*: it pulls the next clause into the past.`,
          t`The leaving came before that past time, so the clause takes the past perfect: *that you had left your handbag*.`,
          t`*When you came to see me last Friday* is a correct simple past with a finished time.`,
        ],
      },
    },
    {
      id: "C03-Q4",
      source: { kind: "authored" },
      stem: t`Find the part of the sentence that has an error. If there is none, choose No error. (a) The rebel leader was hanged at dawn, (b) a week after the court had rejected his appeal, (c) and the old fort where it happened is now a museum.`,
      verify: { kind: "value", inputs: {  }, params: { q: "hanged" } },
      options: [
        { key: "A", text: t`(a) The rebel leader was hanged at dawn,`, correct: false, misconceptionId: "C03-M6", value: "part_a" },
        { key: "B", text: t`(b) a week after the court had rejected his appeal,`, correct: false, misconceptionId: "C03-M3", value: "part_b" },
        { key: "C", text: t`(c) and the old fort where it happened is now a museum.`, correct: false, misconceptionId: "C03-M10", value: "part_c" },
        { key: "D", text: t`No error`, correct: true, value: "no_error" },
      ],
      solution: {
        steps: [
          t`A person executed by hanging *was hanged*, so that form is right.`,
          t`After *after*, the past perfect *had rejected* is correct, and so would the simple past be.`,
          t`*Is now a museum* speaks of today, so the present is right. Every part passes: no error.`,
        ],
      },
    },
    {
      id: "C03-Q5",
      source: { kind: "authored" },
      stem: t`Find the part of the sentence that has an error. If there is none, choose No error. (a) As soon as the rain stopped, (b) the villagers saw that the river had risen, (c) but Rohan did not went to check it.`,
      verify: { kind: "value", inputs: {  }, params: { q: "river" } },
      options: [
        { key: "A", text: t`(a) As soon as the rain stopped,`, correct: false, misconceptionId: "C03-M4", value: "part_a" },
        { key: "B", text: t`(b) the villagers saw that the river had risen,`, correct: false, misconceptionId: "C03-M6", value: "part_b" },
        { key: "C", text: t`(c) but Rohan did not went to check it.`, correct: true, value: "part_c" },
        { key: "D", text: t`No error`, correct: false, misconceptionId: "C03-M5", value: "no_error" },
      ],
      solution: {
        steps: [
          t`*Did* takes the base form: *Rohan did not go to check it*, not *did not went*.`,
          t`*As soon as the rain stopped* is right: the simple past fits after *as soon as*.`,
          t`*The river had risen* is right: *rise* (go up) goes *rose*, *risen*.`,
        ],
      },
    },
    {
      id: "C03-Q6",
      source: { kind: "authored" },
      stem: t`Find the part of the sentence that has an error. If there is none, choose No error. (a) Hardly had the bowler (b) begun his first over (c) than it started to rain.`,
      verify: { kind: "value", inputs: {  }, params: { q: "bowler" } },
      options: [
        { key: "A", text: t`(a) Hardly had the bowler`, correct: false, misconceptionId: "C03-M1", value: "part_a" },
        { key: "B", text: t`(b) begun his first over`, correct: false, misconceptionId: "C03-M5", value: "part_b" },
        { key: "C", text: t`(c) than it started to rain.`, correct: true, value: "part_c" },
        { key: "D", text: t`No error`, correct: false, misconceptionId: "C03-M9", value: "no_error" },
      ],
      solution: {
        steps: [
          t`*Hardly* pairs with *when*, not *than*: hardly had the bowler begun his first over when it started to rain.`,
          t`*Hardly had the bowler* is the correct inverted order, and *begun* is the past participle of *begin*.`,
          t`So the error is *than it started to rain*.`,
        ],
      },
    },
  ],
};
