import type { Concept } from "../../../types.ts";

const t = String.raw;

export const c03: Concept = {
  id: "C03",
  status: "approved",
  hook: {
    prompt: t`Many people say *If I would have known, I would have come.* Both halves have *would have*. Is it right?`,
    reveal: t`No. *Would have* belongs in the result. The condition takes the past perfect: *If I had known, I would have come*, or *Had I known, I would have come*.`,
  },
  explanation: {
    intuition: [
      t`A **conditional** sentence says that one thing happens if another does: *If it rains, the match stops.*`,
      t`A **real** condition can come true; an **unreal** one is imagined, against the facts or unlikely.`,
      t`For an unreal condition, English moves the verb one step back into the past: *if I were*, *if I had known*.`,
      t`*Will* and *would* normally go in the result clause, not in the if-clause.`,
      t`*Wish*, *as if* and *it is time* also take a past form for something unreal.`,
      t`And a past main verb usually pulls the verb of its clause into the past: *He said that he was ill.*`,
    ],
    formal: [
      {
        title: "Real conditions: zero and first",
        points: [
          t`An **if-sentence** has two clauses: the **if-clause** (the condition) and the **main clause** (the result).`,
          t`Either may come first; a comma follows an if-clause that leads: *If it rains, we stay in.*`,
          t`**Zero conditional**, for what always happens: the present in both clauses: *If you heat ice, it melts.*`,
          t`**First conditional**, for a likely future: if + present, will + verb: *If it rains, we will stay in.*`,
          t`The if-clause takes no *will* for the future: *If Ramesh is promoted* (not *will be promoted*), he will earn more.`,
          t`A time clause about the future works the same way (see Verbs and Tenses): *When he comes, I will tell him.*`,
        ],
      },
      {
        title: "Unreal conditions: second and third",
        points: [
          t`An **unreal** condition is untrue or unlikely, so its verb moves one step into the past.`,
          t`**Second conditional**, unreal now or unlikely: if + past, would + verb: *If I had a car, I would drive.*`,
          t`With *be*, written English uses *were* for every person: *if I were you*, *if he were here*.`,
          t`*If I was you* is common in speech, but *were* is the form every grammar accepts.`,
          t`**Third conditional**, an unreal past: if + past perfect, would have + past participle.`,
          t`*If she had driven carefully, she would not have had an accident.* Could have or might have also fit.`,
        ],
      },
      {
        title: "Keep each clause in its place",
        points: [
          t`In the usual pattern, *would* and *would have* go in the main clause: *If he had worked harder* (not *would have worked*).`,
          t`Keep each pair in step: in an unreal condition, if + past (or *were to*) takes *would*; in a likely one, if + present, *will*.`,
          t`*Were to* + verb makes a second conditional too: *If the bus were to break down, we would walk.*`,
          t`Exception: *will* or *would* in the if-clause can show willingness, in a polite request: *If you will wait here, I will call him.*`,
          t`A **mixed conditional** joins two times, most often a past condition to a present result: *If I had eaten, I would not be hungry now.*`,
        ],
      },
      {
        title: "Inversion: conditions without if",
        points: [
          t`Formal English can drop *if* and put the verb before the subject. This is called **inversion**.`,
          t`*Had I known* means *If I had known*: *Had I known, I would have helped.*`,
          t`*Were I* means *If I were*: *Were I rich, I would build a school.*`,
          t`*Should you need* means *If you need*, a polite, less likely future: *Should you need help, call me.*`,
          t`Once the verb moves up, *if* goes: *If had I known* is wrong.`,
          t`The usual verbs are *had*, *were* and *should*, never *did*: *Did I know* asks a question.`,
        ],
      },
      {
        title: "Wish, as if, it is time",
        points: [
          t`After *wish*, an unreal present takes the past, with *were* and *could*: *I wish I knew*; *I wish I could swim.*`,
          t`An unreal past takes the past perfect: *I wish I had studied harder* (I didn't).`,
          t`*Wish* + *would* asks for a change in someone or something else: *I wish it would stop raining.* Never *I wish I would*.`,
          t`*As if* and *as though* work the same way: *He talks as if he owned the hostel* (he doesn't).`,
          t`When the thing may well be true, the present also fits: *She looks as if she is tired.*`,
          t`*It is time* (or *high time*) + past: *It is time we left.* We have not left yet.`,
        ],
      },
      {
        title: "Unless means if not",
        points: [
          t`**Unless** means *if not*: *Unless you hurry* means *If you do not hurry*.`,
          t`*Unless* already carries the *not*, so *unless you do not hurry* turns the sense upside down.`,
          t`Write *Unless you hurry, you will miss the bus*. A second *not* is almost always a slip, because it reverses the sense.`,
          t`Like *if*, *unless* takes the present for the future: *unless it rains*, not *unless it will rain*.`,
        ],
      },
      {
        title: "The sequence of tenses",
        points: [
          t`The **sequence of tenses** is the rule that a clause's verb follows the tense of the main verb.`,
          t`A past main verb usually pulls its clause into the past: *He said that he was ill.*`,
          t`So *will* becomes *would*, *can* becomes *could*, *is* becomes *was*: *She knew that she could win.*`,
          t`A present or future main verb leaves the clause free: *He says that he was ill*; *he says he will come.*`,
          t`Exception: a **universal truth** keeps the present, which every grammar accepts: *The teacher said that the earth is round.*`,
          t`Reported speech shifts tenses the same way; Direct and Indirect Speech teaches it in full.`,
        ],
      },
    ],
    worked: {
      prompt: t`Put the condition *it rains* and the result *I stay in* into each of the four conditionals.`,
      steps: [
        t`Zero, for what always happens: the present in both clauses: *If it rains, I stay in.*`,
        t`First, for a likely future: if + present, will in the main clause: *If it rains, I will stay in.*`,
        t`Second, unreal now: one step back, if + past, would + verb: *If it rained, I would stay in.*`,
        t`Third, an unreal past: if + past perfect, would have + past participle: *If it had rained, I would have stayed in.*`,
      ],
      answer: t`$$\begin{array}{l|l} \text{If-clause} & \text{Main clause} \\ \hline \text{if it rains,} & \text{I stay in} \\ \text{if it rains,} & \text{I will stay in} \\ \text{if it rained,} & \text{I would stay in} \\ \text{if it had rained,} & \text{I would have stayed in} \end{array}$$`,
    },
    visualSpec: t`A pair of sliders: one moves the condition from real to unreal and from now to the past, and the if-clause and main clause change their verbs to match.`,
  },
  misconceptions: [
    {
      id: "C03-M1",
      mistake: "Puts will in an if-, unless- or time clause about the future: if it will rain, unless it will rain, when he will come.",
      remediation: "A condition or time clause about the future takes the present: unless it rains, when he comes. Will goes in the main clause; in the if-clause it only means willingness, as in if you will wait.",
      fallback: { kind: "concept", id: "C02" },
    },
    {
      id: "C03-M2",
      mistake: "Puts would or would have in the if-clause or after wish, matching the main clause: if he would have worked, I wish I would have gone.",
      remediation: "Would and would have belong to the main clause. The if-clause takes the past or the past perfect, and so does a wish about yourself: if he had worked, I wish I had gone. (*I wish you would* + verb is correct for wanting someone or something else to change; *I wish I would* is not.)",
      fallback: { kind: "none" },
    },
    {
      id: "C03-M3",
      mistake: "Uses the simple past or the present perfect for an unreal past: if he started early, if you have asked me, I wish I went.",
      remediation: "An unreal past moves one step further back, to the past perfect: if he had started, if you had asked me, I wish I had gone.",
      fallback: { kind: "none" },
    },
    {
      id: "C03-M4",
      mistake: "Mixes the real and unreal patterns: a present if-clause with would (if he starts, he would have), or a past one with will (if you were to settle, it will be).",
      remediation: "Keep the pair in step: if + present goes with will; if + past (or were to) goes with would; if + past perfect goes with would have (or would + verb for a present result, in a mixed conditional).",
      fallback: { kind: "none" },
    },
    {
      id: "C03-M5",
      mistake: "Thinks a past result takes would + bare verb, so marks would have + past participle as an error.",
      remediation: "A result in the unreal past takes would have + past participle: I would have told you, they would have expected it.",
      fallback: { kind: "none" },
    },
    {
      id: "C03-M6",
      mistake: "Keeps the present or can after wish, as if and it is time for something unreal: I wish I can, it is time we go.",
      remediation: "For an unreal present these take the past: I wish I could, I wish I were, it is time we went. An unreal past takes the past perfect.",
      fallback: { kind: "none" },
    },
    {
      id: "C03-M7",
      mistake: "Adds a second not after unless: unless you do not train.",
      remediation: "Unless already means if not. Unless you train means if you do not train; a second not reverses the sense.",
      fallback: { kind: "none" },
    },
    {
      id: "C03-M8",
      mistake: "Keeps a present or future verb in a clause after a past main verb about the past (were sure that the rain will stop), or marks the past forms that go with it (was, would, at that time) as errors.",
      remediation: "A past main verb usually pulls its clause into the past: they were sure that the rain would stop. Past forms and time words such as would and at that time are then right, not errors.",
      fallback: { kind: "none" },
    },
    {
      id: "C03-M9",
      mistake: "Gets inversion wrong: keeps if after moving the verb (if had I known), or thinks a condition without if (Had I known) is an error.",
      remediation: "Had I known, Were I and Should you need are correct conditions without if. Once the verb moves before the subject, if is dropped.",
      fallback: { kind: "none" },
    },
    {
      id: "C03-M10",
      mistake: "Thinks a universal truth after a past verb must move into the past, so marks light travels as an error.",
      remediation: "A universal truth may stay in the present even after a past verb, and every grammar accepts it: he knew that light travels faster than sound. (*Travelled* is also heard, so the present is never the error.)",
      fallback: { kind: "none" },
    },
  ],
  items: [
    {
      id: "C03-Q1",
      source: { kind: "pyqvault-practice", ref: "nda/grammar/practice 90b480d6" },
      stem: t`Choose the correct form for the blank: If Mohan ________ at 5 a.m., he would not have missed the train.`,
      verify: { kind: "value", inputs: {  }, params: { q: "third" } },
      options: [
        { key: "A", text: t`started`, correct: false, misconceptionId: "C03-M3", value: "started" },
        { key: "B", text: t`would have started`, correct: false, misconceptionId: "C03-M2", value: "would_have_started" },
        { key: "C", text: t`had started`, correct: true, value: "had_started" },
        { key: "D", text: t`starts`, correct: false, misconceptionId: "C03-M4", value: "starts" },
      ],
      solution: {
        steps: [
          t`*Would not have missed* is the main clause of a third conditional: an unreal past.`,
          t`Its if-clause takes the past perfect: *If Mohan had started at 5 a.m.*`,
          t`*Started* is a second-conditional form, *starts* a real one, and *would have* never goes in the if-clause.`,
        ],
      },
    },
    {
      id: "C03-Q2",
      source: { kind: "pyqvault-practice", ref: "nda/spotting-errors/2022 Sep 6ff41336" },
      stem: t`Find the part of the sentence that has an error. If there is none, choose No error. (a) If you have asked me (b) for the truth, I would have told (c) you at that time.`,
      verify: { kind: "value", inputs: {  }, params: { q: "asked" } },
      options: [
        { key: "A", text: t`(a) If you have asked me`, correct: true, value: "part_a" },
        { key: "B", text: t`(b) for the truth, I would have told`, correct: false, misconceptionId: "C03-M5", value: "part_b" },
        { key: "C", text: t`(c) you at that time.`, correct: false, misconceptionId: "C03-M8", value: "part_c" },
        { key: "D", text: t`No error`, correct: false, misconceptionId: "C03-M3", value: "no_error" },
      ],
      solution: {
        steps: [
          t`*I would have told* is the main clause of a third conditional, so the if-clause needs the past perfect.`,
          t`*If you have asked me* uses the present perfect: it should be *If you had asked me*.`,
          t`*For the truth, I would have told* and *you at that time* are right, so the error is in part (a).`,
        ],
      },
    },
    {
      id: "C03-Q3",
      source: { kind: "authored" },
      stem: t`Which one of the following sentences is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "unless" } },
      options: [
        { key: "A", text: t`Unless you do not train daily, you will fail the fitness test.`, correct: false, misconceptionId: "C03-M7", value: "unless_do_not_train" },
        { key: "B", text: t`Unless the bridge is repaired, buses cannot cross the river.`, correct: true, value: "unless_repaired" },
        { key: "C", text: t`I wish I can speak Marathi as well as my sister.`, correct: false, misconceptionId: "C03-M6", value: "wish_can_speak" },
        { key: "D", text: t`The parade will go ahead unless it will rain tomorrow.`, correct: false, misconceptionId: "C03-M1", value: "unless_will_rain" },
      ],
      solution: {
        steps: [
          t`*Unless the bridge is repaired* means *if it is not repaired*: present for the future, with one *not*. Correct.`,
          t`*Unless you do not train* has a second *not*: write *Unless you train daily*.`,
          t`*Unless it will rain* should be *unless it rains*; *I wish I can* should be *I wish I could*.`,
        ],
      },
    },
    {
      id: "C03-Q4",
      source: { kind: "authored" },
      stem: t`Kavya missed the farewell party last week. She says, "I wish I ________ to the farewell party." Choose the correct words for the blank.`,
      verify: { kind: "value", inputs: {  }, params: { q: "wish" } },
      options: [
        { key: "A", text: t`can go`, correct: false, misconceptionId: "C03-M6", value: "can_go" },
        { key: "B", text: t`went`, correct: false, misconceptionId: "C03-M3", value: "went" },
        { key: "C", text: t`would have gone`, correct: false, misconceptionId: "C03-M2", value: "would_have_gone" },
        { key: "D", text: t`had gone`, correct: true, value: "had_gone" },
      ],
      solution: {
        steps: [
          t`The farewell was last week, so the wish is about an unreal past: she did not go.`,
          t`An unreal past after *wish* takes the past perfect: *I wish I had gone.*`,
          t`*Went* is for an unreal present, *can go* breaks the rule that *wish* takes a past form, and *would have* belongs in a main clause.`,
        ],
      },
    },
    {
      id: "C03-Q5",
      source: { kind: "authored" },
      stem: t`Which one of the following sentences is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "were" } },
      options: [
        { key: "A", text: t`If you were to settle in Pune, it will be the best decision.`, correct: false, misconceptionId: "C03-M4", value: "were_to_will" },
        { key: "B", text: t`If had I known about the strike, I would have taken the metro.`, correct: false, misconceptionId: "C03-M9", value: "if_had_i_known" },
        { key: "C", text: t`Were I the captain, I would change the batting order.`, correct: true, value: "were_i_captain" },
        { key: "D", text: t`The umpires were sure that the rain will stop before the match began.`, correct: false, misconceptionId: "C03-M8", value: "sure_will_stop" },
      ],
      solution: {
        steps: [
          t`*Were I the captain* is the inverted form of *If I were the captain*, with *would* in the main clause. Correct.`,
          t`*If had I known* keeps *if* after inverting: write *Had I known* or *If I had known*.`,
          t`*Were to* needs *would*, not *will*; and after the past *were sure*, *will stop* becomes *would stop*.`,
        ],
      },
    },
    {
      id: "C03-Q6",
      source: { kind: "authored" },
      stem: t`Find the part of the sentence that has an error. If there is none, choose No error. (a) Had the cadets known (b) that light travels faster than sound, (c) they would have expected the flash before the bang.`,
      verify: { kind: "value", inputs: {  }, params: { q: "light" } },
      options: [
        { key: "A", text: t`(a) Had the cadets known`, correct: false, misconceptionId: "C03-M9", value: "part_a" },
        { key: "B", text: t`(b) that light travels faster than sound,`, correct: false, misconceptionId: "C03-M10", value: "part_b" },
        { key: "C", text: t`(c) they would have expected the flash before the bang.`, correct: false, misconceptionId: "C03-M5", value: "part_c" },
        { key: "D", text: t`No error`, correct: true, value: "no_error" },
      ],
      solution: {
        steps: [
          t`*Had the cadets known* is the inverted form of *If the cadets had known*: correct.`,
          t`*Light travels faster than sound* is a universal truth, so it stays in the present after *had known*.`,
          t`*Would have expected* is the right main clause for the past perfect condition. So there is no error.`,
        ],
      },
    },
  ],
};
