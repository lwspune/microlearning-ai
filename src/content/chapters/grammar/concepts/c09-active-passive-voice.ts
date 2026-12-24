import type { Concept } from "../../../types.ts";

const t = String.raw;

export const c09: Concept = {
  id: "C09",
  status: "approved",
  hook: {
    prompt: t`A student writes the passive of *They found him guilty* as *He found them guilty*: the two people have swapped places, so the voice has changed. Is the student right?`,
    reveal: t`**No.** *He found them guilty* is still active, and it says something new: now he does the finding. The passive keeps who did what and changes the verb: *He was found guilty by them.*`,
  },
  explanation: {
    intuition: [
      t`**Voice** tells us whether the subject of a sentence does the action or receives it.`,
      t`*Ravi broke the window*: the subject, Ravi, does the breaking. This is the **active voice**.`,
      t`To make it passive, the **object** (what the action is done to), *the window*, moves to the front as the subject.`,
      t`The old subject moves to the end, after *by*: *by Ravi*.`,
      t`The verb becomes a form of *be* plus the past participle: *broke* becomes *was broken*.`,
      t`*The window was broken by Ravi* is the **passive voice**: the same event, still in the past.`,
    ],
    formal: [
      {
        title: "Be plus the past participle",
        points: [
          t`A **transitive** verb is one with an object: *catch the thief*. As a rule, only a verb with an object has a passive.`,
          t`The passive verb is a form of *be* plus the **past participle**, the form used after *have*: *caught*, *written*, *sung*.`,
          t`Use the participle, not the simple past: *was written*, not *was wrote*; *was sung*, not *was sang*.`,
          t`Every part of the passive verb must be there: *is being written*, not *is written* for *is writing*.`,
        ],
      },
      {
        title: "Four steps to convert",
        points: [
          t`Step 1: find the object and make it the new subject: *The police caught* **the thief**.`,
          t`Step 2: put *be* in the tense of the active verb: *caught* is simple past, so *was*.`,
          t`Step 3: add the past participle: *The thief was caught*.`,
          t`Step 4: the old subject, the **agent** (the doer), follows *by*: *The thief was caught by the police*.`,
          t`*Be* agrees with the new subject: *The thieves were caught*, not *was caught*.`,
          t`A pronoun changes case as it moves: *They praised him* becomes *He was praised by them*.`,
        ],
      },
      {
        title: "The tense stays the same",
        points: [
          t`Simple present and past: *writes* becomes *is written*; *wrote* becomes *was written*.`,
          t`Continuous: *is writing* becomes *is being written*; *was writing* becomes *was being written*.`,
          t`Perfect: *has written* becomes *has been written*; *had written* becomes *had been written*.`,
          t`Future: *will write* becomes *will be written*; *is going to write* becomes *is going to be written*.`,
          t`Modals: *must write* becomes *must be written*, and so with *can*, *should*, *may* and *have to*.`,
          t`The perfect continuous and the future continuous have no passive in common use: *has been being written* and *will be being written* are avoided.`,
        ],
      },
      {
        title: "Keeping or dropping the agent",
        points: [
          t`Keep *by* and the agent when the doer matters: *The bridge was designed by a young engineer*.`,
          t`Usually drop it when the doer is unknown, obvious or people in general.`,
          t`*People speak English all over the world* becomes *English is spoken all over the world*.`,
          t`So *by someone*, *by people*, and *by us* or *by them* meaning people in general are usually left out: *My bag has been stolen*.`,
          t`Words of time, place and manner stay as they were: *by Friday* is a time, not an agent.`,
        ],
      },
      {
        title: "Questions and commands",
        points: [
          t`A yes-no question keeps the helping verb first: *Did he write it?* becomes *Was it written by him?*`,
          t`*Who* becomes *by whom*: *Who wrote it?* becomes *By whom was it written?* (in speech, also *Who was it written by?*).`,
          t`After *by whom* the helping verb still comes before the subject: *By whom was it written*, not *By whom it was written*.`,
          t`A command takes *let* + object + *be* + participle: *Shut the door* becomes *Let the door be shut*.`,
          t`A request may use *you are requested to*: *Please help me* becomes *You are requested to help me*.`,
          t`*The door is shut* only states a fact; it is no longer a command.`,
        ],
      },
      {
        title: "Two objects and prepositions",
        points: [
          t`Verbs such as *give*, *show*, *offer* and *tell* can take two objects, a person and a thing: *He gave me a book*.`,
          t`Either object can become the subject: *I was given a book*, or *A book was given to me*.`,
          t`When the thing becomes the subject, the person usually takes *to*: *A book was given to me*.`,
          t`A **prepositional verb** is a verb with its fixed preposition: *look after*, *laugh at*, *object to*.`,
          t`Its passive keeps the preposition: *Everyone laughed at him* becomes *He was laughed at by everyone*.`,
        ],
      },
      {
        title: "Verbs with no passive",
        points: [
          t`An **intransitive** verb has no object, so it has no passive: *arrive*, *die*, *go*, *happen*.`,
          t`But a verb with a fixed preposition does have one: *They arrived at a decision* becomes *A decision was arrived at*.`,
          t`A **linking verb** joins the subject to a description: *She became a doctor* has no passive.`,
          t`Some **stative** verbs (verbs of a state, not an action) have no passive even with an object.`,
          t`*Have* meaning possess, *resemble*, *lack* and *suit* stay active: *Meera has a car*; *Meera resembles her aunt*.`,
          t`Other stative verbs do have one: *Everyone loves her* becomes *She is loved by everyone*.`,
        ],
      },
    ],
    worked: {
      prompt: t`Change into the passive voice: The workers are repairing the old bridge.`,
      steps: [
        t`Find the object: *the old bridge*. It becomes the new subject.`,
        t`Find the tense: *are repairing* is the present continuous. The shift table gives *be* + *being* + past participle.`,
        t`$$\begin{array}{l|l} \text{Active} & \text{Passive} \\ \hline \text{repair(s)} & \text{is/are repaired} \\ \text{repaired} & \text{was/were repaired} \\ \text{is/are repairing} & \text{is/are being repaired} \\ \text{has/have repaired} & \text{has/have been repaired} \\ \text{will repair} & \text{will be repaired} \\ \text{must repair} & \text{must be repaired} \end{array}$$`,
        t`*Be* agrees with the new subject: *the old bridge* is singular, so *is being repaired*, not *are being repaired*.`,
        t`The agent, *the workers*, is obvious and may be dropped.`,
      ],
      answer: t`*The old bridge is being repaired (by the workers).*`,
    },
    figure: {
      alt: "Two rows of word cards. Top row, marked active: Ravi, broke, the window. Bottom row, marked passive: The window, was broken, by Ravi. One arrow carries the window from the end of the top row to the start of the bottom row; a crossing arrow carries Ravi from the start of the top row to by Ravi at the end.",
      axes: "none",
      view: { x: [-0.2, 10.2], y: [0.7, 5.9] },
      elements: [
        { kind: "label", at: [5, 5.2], label: "active", labelAt: "n", tone: "muted", step: 2 },
        { kind: "box", at: [1.6, 4.6], w: 2.4, h: 0.7, label: "Ravi", step: 2 },
        { kind: "box", at: [5, 4.6], w: 2.4, h: 0.7, label: "broke", step: 2 },
        { kind: "box", at: [8.4, 4.6], w: 3.2, h: 0.7, label: "the window", step: 2 },
        { kind: "vector", from: [7.8, 4.15], to: [2.3, 2.4], step: 3 },
        { kind: "box", at: [1.6, 1.9], w: 3.2, h: 0.7, label: "The window", step: 3 },
        { kind: "vector", from: [2.2, 4.15], to: [7.7, 2.4], step: 4 },
        { kind: "box", at: [8.4, 1.9], w: 2.8, h: 0.7, label: "by Ravi", step: 4 },
        { kind: "box", at: [5, 1.9], w: 3, h: 0.7, label: "was broken", tone: "good", step: 5 },
        { kind: "label", at: [5, 1.4], label: "passive", labelAt: "s", tone: "muted", step: 6 },
      ],
    },
    visualSpec: t`Word cards of an active sentence: the student drags the object to the front and the subject behind by, and the verb card turns into be + past participle in the same tense.`,
  },
  misconceptions: [
    {
      id: "C09-M1",
      mistake: "Puts be in a different tense from the active verb: is or are for a past verb, simple past for a present perfect, present perfect with a finished past time such as ago.",
      remediation: "The passive keeps the active tense: only the verb's form changes. Gave is simple past, so were given; has granted is present perfect, so has been granted; built ... ago stays simple past, was built.",
      fallback: { kind: "concept", id: "C02" },
    },
    {
      id: "C09-M2",
      mistake: "Leaves out a part of the passive verb: drops be, being or been (has granted, were interviewed for was interviewing, let the anthem sang, the castle built).",
      remediation: "Every passive verb needs its form of be and the past participle: was interviewing becomes were being interviewed, has granted becomes has been granted, and a command needs let ... be sung.",
      fallback: { kind: "none" },
    },
    {
      id: "C09-M3",
      mistake: "Does not fit the verb to the new subject: leaves a pronoun in the object case (him has been granted) or makes be agree with the old subject (the social workers was, you was).",
      remediation: "The new subject decides the form: him becomes he, and be agrees with the new subject in number: the social workers were, you were.",
      fallback: { kind: "none" },
    },
    {
      id: "C09-M4",
      mistake: "Swaps the doer and the receiver, so the sentence says something else (the reporter was being interviewed by the social workers; the king who loved the people).",
      remediation: "The passive changes the form, not the meaning: whoever did the action in the active still does it, now after by. Check who acts on whom before and after.",
      fallback: { kind: "none" },
    },
    {
      id: "C09-M5",
      mistake: "Keeps statement word order in a passive question: by whom you were given.",
      remediation: "A question keeps the helping verb before the subject in the passive too: By whom were you given permission?",
      fallback: { kind: "none" },
    },
    {
      id: "C09-M6",
      mistake: "Turns a command into a statement of fact: Sing the national anthem becomes The national anthem is sung.",
      remediation: "A command stays a command in the passive: let + object + be + past participle, as in Let the national anthem be sung.",
      fallback: { kind: "none" },
    },
    {
      id: "C09-M7",
      mistake: "Drops the fixed preposition of a prepositional verb in the passive: was objected by, was laughed by.",
      remediation: "A prepositional verb keeps its preposition in the passive, just before by: The plan was objected to by the members.",
      fallback: { kind: "none" },
    },
    {
      id: "C09-M8",
      mistake: "Uses the simple past (sang, wrote) or a made-up -ed form instead of the past participle after be.",
      remediation: "The passive takes the past participle, the form used after have: be sung, be written, be put.",
      fallback: { kind: "concept", id: "C02" },
    },
    {
      id: "C09-M9",
      mistake: "Puts an intransitive verb (arrive, happen, go) into the passive, taking a time or place phrase after it for an object.",
      remediation: "An intransitive verb has no object to move to the front, so it has no passive: The accident happened at noon stays active.",
      fallback: { kind: "none" },
    },
    {
      id: "C09-M10",
      mistake: "Puts a stative verb of having or likeness (have meaning possess, resemble) into the passive because it has an object.",
      remediation: "Some stative verbs have no passive even with an object: have meaning possess, resemble, lack and suit. Meera resembles her grandmother stays active.",
      fallback: { kind: "concept", id: "C02" },
    },
  ],
  items: [
    {
      id: "C09-Q1",
      source: { kind: "pyqvault-practice", ref: "nda/grammar/practice efeba707" },
      stem: t`Choose the sentence that correctly puts this into the passive voice: The reporter was interviewing the social workers.`,
      verify: { kind: "value", inputs: {  }, params: { q: "reporter" } },
      options: [
        { key: "A", text: t`The social workers were interviewed by the reporter.`, correct: false, misconceptionId: "C09-M2", value: "were_interviewed" },
        { key: "B", text: t`The reporter was being interviewed by the social workers.`, correct: false, misconceptionId: "C09-M4", value: "reporter_interviewed" },
        { key: "C", text: t`The social workers were being interviewed by the reporter.`, correct: true, value: "were_being_interviewed" },
        { key: "D", text: t`The social workers was being interviewed by the reporter.`, correct: false, misconceptionId: "C09-M3", value: "was_being_interviewed" },
      ],
      solution: {
        steps: [
          t`The object *the social workers* becomes the subject; *was interviewing* is the past continuous, so the passive needs *was/were being* + participle.`,
          t`*The social workers* is plural, so *be* is *were*: *The social workers were being interviewed by the reporter.*`,
          t`*Was being* keeps the old subject's number, *were interviewed* drops *being* and turns it simple past, and swapping the two makes the reporter the one interviewed.`,
        ],
      },
    },
    {
      id: "C09-Q2",
      source: { kind: "pyqvault-practice", ref: "nda/grammar/practice 3e285957" },
      stem: t`Choose the sentence that correctly puts this into the passive voice: The Principal has granted him a scholarship.`,
      verify: { kind: "value", inputs: {  }, params: { q: "scholarship" } },
      options: [
        { key: "A", text: t`He has been granted a scholarship by the Principal.`, correct: true, value: "he_has_been_granted" },
        { key: "B", text: t`Him has been granted a scholarship by the Principal.`, correct: false, misconceptionId: "C09-M3", value: "him_has_been_granted" },
        { key: "C", text: t`A scholarship has granted to him by the Principal.`, correct: false, misconceptionId: "C09-M2", value: "has_granted_to_him" },
        { key: "D", text: t`A scholarship was granted to him by the Principal.`, correct: false, misconceptionId: "C09-M1", value: "was_granted_to_him" },
      ],
      solution: {
        steps: [
          t`*Has granted* is the present perfect, so the passive is *has been granted*.`,
          t`*Grant* has two objects; the person *him* becomes the subject and so changes case to *he*: *He has been granted a scholarship by the Principal.*`,
          t`*Him has been* keeps the object case, *has granted to him* drops *been*, and *was granted* turns the present perfect into the simple past.`,
        ],
      },
    },
    {
      id: "C09-Q3",
      source: { kind: "pyqvault-practice", ref: "nda/grammar/practice 2c7dc867" },
      stem: t`Choose the sentence that correctly puts this question into the passive voice: Who gave you permission to enter?`,
      verify: { kind: "value", inputs: {  }, params: { q: "permission" } },
      options: [
        { key: "A", text: t`By whom was you given permission to enter?`, correct: false, misconceptionId: "C09-M3", value: "by_whom_was_you" },
        { key: "B", text: t`By whom you were given permission to enter?`, correct: false, misconceptionId: "C09-M5", value: "by_whom_you_were" },
        { key: "C", text: t`By whom are you given permission to enter?`, correct: false, misconceptionId: "C09-M1", value: "by_whom_are_you" },
        { key: "D", text: t`By whom were you given permission to enter?`, correct: true, value: "by_whom_were_you" },
      ],
      solution: {
        steps: [
          t`*Who* becomes *by whom*, and *gave* is simple past, so the passive verb is *was/were given*.`,
          t`The new subject is *you*, which takes *were*, and the helping verb comes before it: *By whom were you given permission to enter?*`,
          t`*Was you* breaks agreement, *by whom you were* uses statement order, and *are you given* turns the past into the present.`,
        ],
      },
    },
    {
      id: "C09-Q4",
      source: { kind: "authored" },
      stem: t`Choose the sentence that correctly puts this command into the passive voice: Sing the national anthem.`,
      verify: { kind: "value", inputs: {  }, params: { q: "anthem" } },
      options: [
        { key: "A", text: t`Let the national anthem be sung.`, correct: true, value: "let_be_sung" },
        { key: "B", text: t`Let the national anthem be sang.`, correct: false, misconceptionId: "C09-M8", value: "let_be_sang" },
        { key: "C", text: t`The national anthem is sung.`, correct: false, misconceptionId: "C09-M6", value: "anthem_is_sung" },
        { key: "D", text: t`Let the national anthem sang.`, correct: false, misconceptionId: "C09-M2", value: "let_sang" },
      ],
      solution: {
        steps: [
          t`A command becomes *let* + object + *be* + past participle.`,
          t`The past participle of *sing* is *sung*: *Let the national anthem be sung.*`,
          t`*Be sang* uses the simple past, *is sung* states a fact instead of giving a command, and *let ... sang* drops *be*.`,
        ],
      },
    },
    {
      id: "C09-Q5",
      source: { kind: "authored" },
      stem: t`In which one of the following sentences is the passive voice used correctly?`,
      verify: { kind: "value", inputs: {  }, params: { q: "nopassive" } },
      options: [
        { key: "A", text: t`The accident was happened at noon.`, correct: false, misconceptionId: "C09-M9", value: "was_happened" },
        { key: "B", text: t`Her grandmother is resembled by Meera.`, correct: false, misconceptionId: "C09-M10", value: "is_resembled" },
        { key: "C", text: t`The joke was laughed at by everyone.`, correct: true, value: "laughed_at" },
        { key: "D", text: t`The plan was objected by the members.`, correct: false, misconceptionId: "C09-M7", value: "objected_by" },
      ],
      solution: {
        steps: [
          t`*Laugh at* is a prepositional verb, so its passive keeps *at*: *The joke was laughed at by everyone* is correct.`,
          t`*Object to* keeps its preposition too: the plan *was objected to* by the members.`,
          t`*Happen* is intransitive, with no object, and *resemble* is a stative verb with no passive, so both stay active.`,
        ],
      },
    },
    {
      id: "C09-Q6",
      source: { kind: "pyqvault-practice", ref: "nda/grammar/2025 Sep a655766f" },
      stem: t`Choose the sentence that correctly puts this into the passive voice: The king whom the people loved built the castle five centuries ago.`,
      verify: { kind: "value", inputs: {  }, params: { q: "castle" } },
      options: [
        { key: "A", text: t`The castle has been built five centuries ago by the king who loved the people.`, correct: false, misconceptionId: "C09-M1", value: "has_been_built" },
        { key: "B", text: t`The castle was built five centuries ago by the king who was loved by the people.`, correct: true, value: "was_built_who_was_loved" },
        { key: "C", text: t`The castle was built five centuries ago by the king who loved the people.`, correct: false, misconceptionId: "C09-M4", value: "who_loved_people" },
        { key: "D", text: t`The castle built five centuries ago by the king loved by the people.`, correct: false, misconceptionId: "C09-M2", value: "castle_built" },
      ],
      solution: {
        steps: [
          t`Main clause: *built* is simple past, with *five centuries ago*, so *The castle was built ... by the king*.`,
          t`Relative clause: *whom the people loved* becomes *who was loved by the people*, with *who* now the subject.`,
          t`*Who loved the people* reverses who loved whom, *the castle built* drops *was*, and *has been built* cannot go with *ago*.`,
        ],
      },
    },
  ],
};
