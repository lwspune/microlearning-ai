import type { Concept } from "../../../types.ts";

const t = String.raw;

export const c02: Concept = {
  id: "C02",
  status: "approved",
  hook: {
    prompt: t`An NDA 2026 question gave the opening words *It is often argued that* and four parts. P: are not the result of innate talent alone. Q: but rather the product of. R: extraordinary achievements. S: sustained effort and deliberate practice. What is their order?`,
    reveal: t`Let grammar decide. *That* opens a clause, which needs a subject: R and S are both noun phrases. P's *are* and *not … but rather* give the frame: subject, then P, then Q. Q ends in *of*, so a noun follows, and sense picks it: achievements are the product of effort, not effort of achievements. So the order is R P Q S.`,
  },
  explanation: {
    intuition: [
      t`In a PQRS question, one sentence is cut into four parts, P, Q, R and S, and you put them back in order.`,
      t`Some questions also give the opening words; they stay first, and the four parts follow them.`,
      t`The cuts often fall in the middle of a phrase, so the way a part ends tells you what comes next.`,
      t`Grammar fixes most of the order: a subject, then its verb, then what the verb needs.`,
      t`A part that starts with *who* or *which* usually sits right after the noun it describes.`,
      t`Fix one join you are sure of, and the options that keep it shrink to one or two.`,
    ],
    formal: [
      {
        title: "Subject, verb, object",
        points: [
          t`The **subject** is who or what the sentence is about: a noun with its little words, such as *our cook*.`,
          t`The **verb** part follows it: it says what the subject does, and it agrees with the subject in number.`,
          t`Then comes the **object**, the thing the action is done to: *bought a basket of mangoes*.`,
          t`In a statement, English puts the verb before its object, though Hindi and Marathi usually put the verb last.`,
          t`A describing clause, such as *which were still green*, follows the noun it describes; a single adjective comes before it (*green mangoes*).`,
          t`After opening words such as *said that* or *argued that*, a new clause begins, so look for its subject next.`,
        ],
        figure: {
          alt: "Four boxes stacked in order, each with its role on the left: subject, Our cook; verb, bought; object, a basket of mangoes; describing, which were still green. Arrows run down from each box to the next, and a note beside the last arrow reads which → mangoes.",
          axes: "none",
          view: { x: [0, 10], y: [0.6, 8.2] },
          elements: [
            { kind: "label", at: [0.1, 7.4], label: "subject", labelAt: "e", tone: "muted", step: 1 },
            { kind: "box", at: [6.4, 7.4], w: 6.8, h: 0.9, label: "Our cook", step: 1 },
            { kind: "vector", from: [4.5, 6.9], to: [4.5, 5.9], step: 2 },
            { kind: "label", at: [0.1, 5.4], label: "verb", labelAt: "e", tone: "muted", step: 2 },
            { kind: "box", at: [6.4, 5.4], w: 6.8, h: 0.9, label: "bought", step: 2 },
            { kind: "vector", from: [4.5, 4.9], to: [4.5, 3.9], step: 3 },
            { kind: "label", at: [0.1, 3.4], label: "object", labelAt: "e", tone: "muted", step: 3 },
            { kind: "box", at: [6.4, 3.4], w: 6.8, h: 0.9, label: "a basket of mangoes", step: 3 },
            { kind: "vector", from: [4.5, 2.9], to: [4.5, 1.9], tone: "good", step: 5 },
            { kind: "label", at: [4.8, 2.4], label: "which → mangoes", labelAt: "e", tone: "accent", step: 5 },
            { kind: "label", at: [0.1, 1.4], label: "describing", labelAt: "e", tone: "muted", step: 5 },
            { kind: "box", at: [6.4, 1.4], w: 6.8, h: 0.9, label: "which were still green", tone: "good", step: 5 },
          ],
        },
      },
      {
        title: "What the verb needs",
        points: [
          t`A singular subject takes a singular verb, *the bus has left*; a plural one a plural verb, *the buses have left*.`,
          t`An *of* phrase usually leaves the number alone: in *the list of names is ready*, the subject is *the list*.`,
          t`As linking verbs, *is*, *was* and *seems* take a **complement**, a word that names or describes the subject: *she is a pilot*.`,
          t`Some verbs take two objects, a person and a thing: *gave the team a cup*.`,
          t`A **modal** such as *must*, *can* or *will* takes a bare verb, the verb without *to*: *must go*, *can swim*.`,
          t`After a modal, or a *to* that starts an infinitive, a verb comes next; but *to* may be a preposition, so try both.`,
        ],
      },
      {
        title: "Relative words follow their noun",
        points: [
          t`A **relative word** (who, which, that, whose) opens a part that describes a noun.`,
          t`*Who* is for people, *which* for things, and *that* for either; *whose* shows that something belongs to the noun.`,
          t`A relative part usually sits right after its noun, or after a short phrase on it: *a gunman who*, *the girl in red who sang*.`,
          t`Its verb agrees with that noun: *a girl who sings*, but *girls who sing*.`,
          t`A part that ends in *who* or *which* usually needs that verb next: *the boy who* … *won the race*.`,
          t`The nearest noun is not always the one described: try each noun, and keep the one that fits in number and sense.`,
        ],
      },
      {
        title: "Open ends and prepositions",
        points: [
          t`Read how each part ends: the cut often falls in the middle of a phrase.`,
          t`A part that ends in *the*, *a*, *its* or *of* needs a noun phrase next: *the habit of* … *reading*.`,
          t`A part that ends in an adjective, such as *comfortable*, needs its noun too: *comfortable assumptions*.`,
          t`A **preposition** (in, on, from, about, for) follows the word that takes it: *worried about*, *famous for*, *erased from*.`,
          t`So a part that begins with a preposition goes after the noun or verb it tells you more about, not just the nearest word.`,
          t`A part that ends in *and*, *but* or *because* needs a whole clause, or a matching part, after it.`,
        ],
      },
      {
        title: "Paired words and so … that",
        points: [
          t`Some joining words come in pairs: *not only … but also*, *either … or*, *neither … nor*, *both … and*.`,
          t`When a pair is used, the part with *not only* or *either* comes before the part with *but also* or *or*.`,
          t`The two halves join like parts: two verbs, *either walk or cycle*; two nouns, *both rice and wheat*.`,
          t`*Either* goes with *or*, and *neither* with *nor*; do not mix them.`,
          t`*So* and *such* set up a result: *so tired that he slept*. The *that* part comes after *so*.`,
        ],
      },
      {
        title: "Fix a pair, strike options",
        points: [
          t`The four options save work: you rarely need to build the whole sentence before you look at them.`,
          t`Find one join you are sure of, such as a part ending in *of* and the only part that starts with a noun.`,
          t`Strike every option that does not keep that pair side by side, in that order.`,
          t`Usually one or two options remain; a second sure pair splits them.`,
          t`This is a time-saver, not a proof: read the last option through as one sentence before you mark it.`,
          t`Pick your pair from grammar, not from a time or place phrase such as *at first* or *in the hall*, which can often move.`,
        ],
      },
    ],
    worked: {
      prompt: t`An NDA 2025 question. Arrange the parts to make one sentence. P: participate in the function. Q: many of the people who had come to. R: the auditorium was overcrowded. S: could not find a seat because. The options are P R Q S, P Q R S, Q P S R and S P R Q.`,
      steps: [
        t`Q ends in *had come to*. R after it, *come to the auditorium*, would leave *was overcrowded* with no subject, so the *to* starts an infinitive and needs a bare verb: P, *participate*.`,
        t`Fix the pair Q P and strike the options without it: P R Q S, P Q R S and S P R Q all lose it.`,
        t`Check the one left, Q P S R: Q holds the subject, *many of the people*, and S its verb, *could not find*.`,
        t`S ends in *because*, which needs a clause, and R gives one: *the auditorium was overcrowded*.`,
      ],
      answer: t`Q P S R`,
    },
    visualSpec: t`A sentence builder: drag the four parts into slots marked subject, verb, object and describing part; each join lights up when its grammar fits.`,
  },
  misconceptions: [
    {
      id: "C02-M1",
      mistake: "Puts a part that begins with who, which or that after the wrong noun (often the nearest one, or the first one named), instead of after the noun it describes and agrees with.",
      remediation: "A relative part usually sits right after the noun it describes, or after a short phrase attached to that noun: a gunman who held a hostage, the girl in the red dress who sang. Test it: who is for people, which for things, and its verb must agree with that noun.",
      fallback: { kind: "none" },
    },
    {
      id: "C02-M2",
      mistake: "Treats the halves of a paired conjunction (not only … but also, either … or, both … and) as free parts, so puts the second half before the first.",
      remediation: "The part with not only or either comes first, and the part with but also or or follows it, joining a matching part.",
      fallback: { kind: "none" },
    },
    {
      id: "C02-M3",
      mistake: "Follows Hindi or Marathi word order, which usually puts the verb last, so places the object before the verb part.",
      remediation: "English order is subject, verb, then object: the part that says what was done comes before the thing it was done to.",
      fallback: { kind: "none" },
    },
    {
      id: "C02-M4",
      mistake: "Puts a part that begins with a preposition (from, on, about, for) after whatever word it lands near, not after the noun or verb it tells us more about.",
      remediation: "A preposition part goes after the word it belongs to: worried about, famous for, a letter from home. Ask which word the phrase tells you more about.",
      fallback: { kind: "none" },
    },
    {
      id: "C02-M5",
      mistake: "Ignores how a part ends, so follows a part that ends in the, of, to, which, while or a verb that needs an object with a part that does not give it, or leaves such a part at the end.",
      remediation: "Read each join: a part ending in of or the needs a noun next, one ending in which usually needs a verb, and one ending in while or and needs a clause.",
      fallback: { kind: "none" },
    },
    {
      id: "C02-M6",
      mistake: "Joins a subject part to a verb part that does not agree with it in number (the prices has, the movie were), choosing the join by meaning alone.",
      remediation: "Match the subject with its verb by number: a singular noun subject takes has or was, a plural one have or were.",
      fallback: { kind: "none" },
    },
    {
      id: "C02-M7",
      mistake: "Thinks the that-part of so … that or such … that can come before so, as if the result could be told before what causes it.",
      remediation: "So or such sets up a result, and the that-part that gives it comes after: so funny that we laughed.",
      fallback: { kind: "none" },
    },
    {
      id: "C02-M8",
      mistake: "Keeps the parts in the printed order P Q R S because each reads well by itself, without testing the joins.",
      remediation: "The letters are only labels. Test each join, starting from the opening words, and use a sure pair to strike options.",
      fallback: { kind: "none" },
    },
  ],
  items: [
    {
      id: "C02-Q1",
      source: { kind: "authored" },
      stem: t`Arrange P, Q, R and S after the opening words to make one sentence.

*After weeks of delay, the engineers* …

P: the old pump

Q: finally repaired

R: to the whole village

S: that supplies water`,
      verify: { kind: "value", inputs: {  }, params: { q: "pump" } },
      options: [
        { key: "A", text: t`P Q R S`, correct: false, misconceptionId: "C02-M8", value: "pqrs" },
        { key: "B", text: t`Q P S R`, correct: true, value: "qpsr" },
        { key: "C", text: t`P S R Q`, correct: false, misconceptionId: "C02-M3", value: "psrq" },
        { key: "D", text: t`S R Q P`, correct: false, misconceptionId: "C02-M1", value: "srqp" },
      ],
      solution: {
        steps: [
          t`The opening words end with the subject, *the engineers*, so the verb part comes next: Q, *finally repaired*.`,
          t`*Repaired* needs its object, the thing repaired: P, *the old pump*. The *that* part describes the pump, so S follows P; *the engineers that supplies* fails in number and sense.`,
          t`*Supplies water* goes on to say where: R, *to the whole village*. The order is Q P S R.`,
        ],
      },
    },
    {
      id: "C02-Q2",
      source: { kind: "authored" },
      stem: t`Arrange P, Q, R and S after the opening words to make one sentence.

*The report said that* …

P: has risen sharply, while

Q: the prices of pulses

R: the price of onions

S: have hardly changed`,
      verify: { kind: "value", inputs: {  }, params: { q: "prices" } },
      options: [
        { key: "A", text: t`Q S R P`, correct: false, misconceptionId: "C02-M5", value: "qsrp" },
        { key: "B", text: t`P Q R S`, correct: false, misconceptionId: "C02-M8", value: "pqrs" },
        { key: "C", text: t`R P Q S`, correct: true, value: "rpqs" },
        { key: "D", text: t`Q P R S`, correct: false, misconceptionId: "C02-M6", value: "qprs" },
      ],
      solution: {
        steps: [
          t`*That* opens a new clause, which needs a subject. P's *has* is singular, so its subject is R, *the price of onions*.`,
          t`P ends in *while*, which needs a second clause: Q, *the prices of pulses*, with its plural verb S, *have hardly changed*.`,
          t`Joining *the prices* to *has* breaks agreement, and ending on *while* leaves it with nothing to join. The order is R P Q S.`,
        ],
      },
    },
    {
      id: "C02-Q3",
      source: { kind: "pyqvault-practice", ref: "nda/sentence-rearrangement/2024 Sep df8baedc" },
      stem: t`Arrange P, Q, R and S to make one sentence.

P: the conflicts and disputes in their mind

Q: music not only relieves the burden

R: on children and the young

S: but also alleviates`,
      verify: { kind: "value", inputs: {  }, params: { q: "music" } },
      options: [
        { key: "A", text: t`Q P R S`, correct: false, misconceptionId: "C02-M5", value: "qprs" },
        { key: "B", text: t`Q R S P`, correct: true, value: "qrsp" },
        { key: "C", text: t`Q S R P`, correct: false, misconceptionId: "C02-M4", value: "qsrp" },
        { key: "D", text: t`S P Q R`, correct: false, misconceptionId: "C02-M2", value: "spqr" },
      ],
      solution: {
        steps: [
          t`Q holds the subject, *music*, and the first half of the pair, *not only relieves the burden*, so it comes first.`,
          t`R tells whom the burden is on, so it follows *the burden*. Then S, *but also alleviates*, the second half.`,
          t`*Alleviates* needs its object: P, *the conflicts and disputes in their mind*. The order is Q R S P.`,
        ],
      },
    },
    {
      id: "C02-Q4",
      source: { kind: "pyqvault-practice", ref: "nda/sentence-rearrangement/2026 Sep 0bd07705" },
      stem: t`Arrange P, Q, R and S after the opening words to make one sentence.

*The movie* …

P: it was hardly possible

Q: were so humorous that

R: to keep a straight face

S: had many scenes which`,
      verify: { kind: "value", inputs: {  }, params: { q: "movie" } },
      options: [
        { key: "A", text: t`Q P R S`, correct: false, misconceptionId: "C02-M6", value: "qprs" },
        { key: "B", text: t`S P R Q`, correct: false, misconceptionId: "C02-M7", value: "sprq" },
        { key: "C", text: t`S R Q P`, correct: false, misconceptionId: "C02-M5", value: "srqp" },
        { key: "D", text: t`S Q P R`, correct: true, value: "sqpr" },
      ],
      solution: {
        steps: [
          t`*The movie* needs its verb: S, *had many scenes which*.`,
          t`Here *which* needs a verb, and it must agree with *scenes*: Q, *were so humorous that*. *The movie were* would break agreement.`,
          t`The *that* part gives the result, so it comes after *so*: P, *it was hardly possible*, then its infinitive, R. The order is S Q P R.`,
        ],
      },
    },
    {
      id: "C02-Q5",
      source: { kind: "authored" },
      stem: t`Arrange P, Q, R and S after the opening words to make one sentence.

*Before the camp, every cadet* …

P: must either

Q: from a doctor

R: pass a fitness test or

S: bring a certificate`,
      verify: { kind: "value", inputs: {  }, params: { q: "cadet" } },
      options: [
        { key: "A", text: t`P R S Q`, correct: true, value: "prsq" },
        { key: "B", text: t`Q P R S`, correct: false, misconceptionId: "C02-M4", value: "qprs" },
        { key: "C", text: t`P Q R S`, correct: false, misconceptionId: "C02-M8", value: "pqrs" },
        { key: "D", text: t`R S P Q`, correct: false, misconceptionId: "C02-M2", value: "rspq" },
      ],
      solution: {
        steps: [
          t`*Every cadet* needs its verb: P, *must either*. *Must* takes a bare verb, so R or S follows.`,
          t`*Either* in P comes before R's *or*, so R gives the first choice, *pass a fitness test*, and S the second, *bring a certificate*.`,
          t`*From a doctor* tells us where the certificate comes from, so Q follows S. The order is P R S Q.`,
        ],
      },
    },
    {
      id: "C02-Q6",
      source: { kind: "authored" },
      stem: t`Arrange P, Q, R and S after the opening words to make one sentence.

*The villagers* …

P: a reward to anyone

Q: have offered

R: who finds

S: their missing calf`,
      verify: { kind: "value", inputs: {  }, params: { q: "calf" } },
      options: [
        { key: "A", text: t`Q P R S`, correct: true, value: "qprs" },
        { key: "B", text: t`R S Q P`, correct: false, misconceptionId: "C02-M1", value: "rsqp" },
        { key: "C", text: t`P R S Q`, correct: false, misconceptionId: "C02-M3", value: "prsq" },
        { key: "D", text: t`Q P S R`, correct: false, misconceptionId: "C02-M5", value: "qpsr" },
      ],
      solution: {
        steps: [
          t`*The villagers* needs its plural verb: Q, *have offered*. Its object comes next: P, *a reward to anyone*.`,
          t`*Who finds* describes *anyone* and agrees with it; after *the villagers* it would need *find*.`,
          t`*Finds* needs its object: S, *their missing calf*. The order is Q P R S.`,
        ],
      },
    },
  ],
};
