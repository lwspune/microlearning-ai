import type { Concept } from "../../../types.ts";

const t = String.raw;

export const c02: Concept = {
  id: "C02",
  status: "approved",
  hook: {
    prompt: t`An NDA paper in 2019 gave: 'It is common for patients to stop ____ medicine as soon as they start feeling better.' The options were eating, gulping, swallowing and taking. All four describe getting a tablet down. Which one does English use?`,
    reveal: t`English **takes** medicine: the two words go together by custom. Eating is like the Hindi 'dawai khana', and gulping and swallowing only describe how a tablet goes down; the usual verb for medicine is take. The answer is **taking**.`,
  },
  explanation: {
    intuition: [
      t`Some words go together by custom, not by any rule of grammar or meaning.`,
      t`Such a habitual pair is a **collocation**: heavy rain, strong wind, make a mistake, do homework.`,
      t`Swap in a word of the same meaning and the pair sounds wrong: 'strong rain', 'do a mistake'.`,
      t`So meaning alone often cannot pick the option; the blank's partner word does.`,
      t`Find the word the blank pairs with, then pick the option that is its usual partner.`,
      t`Learn collocations as pairs, the way the papers ask them.`,
    ],
    formal: [
      {
        title: "Finding the partner",
        points: [
          t`The two words of a collocation are **partners**: in a blank, first find the word the blank pairs with.`,
          t`For a verb blank, the partner is usually the noun after it: '____ a promise'.`,
          t`For an adjective blank, it is the noun the adjective describes: '____ traffic'.`,
          t`Say each option with the partner in your head, and keep the pair English speakers use.`,
          t`Cross out options that only mean the right thing: a synonym is not a partner.`,
          t`Then read the whole sentence again: the doer and the sense must fit too.`,
        ],
      },
      {
        title: "Make or do",
        points: [
          t`**Make** usually goes with things we produce, say or plan: make a mistake, a noise, a promise, progress.`,
          t`**Do** usually goes with tasks, work and duties: do homework, do your duty; and fixed pairs such as do harm and do good.`,
          t`These are tendencies, not laws: we make the bed, though it is a task, and do a drawing, though we produce it.`,
          t`Both **take a decision** and **make a decision** are correct; take is common in British and Indian English.`,
          t`A noun with a verb of its own takes that verb, not make or do: we commit a crime.`,
        ],
      },
      {
        title: "Take, pay, keep and break",
        points: [
          t`**Take**: take medicine, take part, take place.`,
          t`**Pay**: pay attention, pay a visit, pay a compliment.`,
          t`**Keep** and **break**: keep a promise or a secret; break a promise, the law or a record.`,
          t`**Commit** goes with wrongdoing: commit a crime, commit an offence.`,
          t`Learn each verb with its noun, as one unit: 'take part', not just 'part'.`,
        ],
      },
      {
        title: "Verbs that belong to one noun",
        points: [
          t`Many nouns have one or two usual verbs, and a synonym of them sounds wrong.`,
          t`We **pitch** a tent (or put one up); we do not install or plant it.`,
          t`To keep your strength for later is to **conserve** or save energy, not to check or control it.`,
          t`We **crack** or tell a joke; 'cut a joke' is an Indian-English habit.`,
          t`We **lodge**, make or file a complaint with the police.`,
          t`The NDA papers key **meet with an accident** (formal); **have an accident** is the everyday form and just as correct.`,
        ],
      },
      {
        title: "Adjective and adverb partners",
        points: [
          t`Adjectives have partners too: **heavy** rain, **heavy** traffic, a **heavy** smoker.`,
          t`But a **strong** wind, **strong** coffee, and a **high** fever, not a big one.`,
          t`A word of the right strength is not enough: 'strong rain' sounds wrong.`,
          t`Adverbs pair with adjectives: **bitterly** cold, **highly** unlikely, **fully** aware.`,
          t`Some partners are prepositions: interested in, insured against; the Grammar lesson on prepositions teaches them.`,
        ],
      },
      {
        title: "Whose verb is it?",
        points: [
          t`One noun can take different verbs for the different people in a scene.`,
          t`A doctor **prescribes** medicine; the patient **takes** it.`,
          t`An examiner **sets** a paper; a candidate **takes**, or sits, the exam.`,
          t`A speaker **delivers** a lecture; the students **attend** it.`,
          t`So find the subject of the blank's verb, and pick that person's verb.`,
        ],
        figure: {
          alt: "Two boxes at the top, doctor and patient, each with an arrow down to a medicine box below: the doctor's arrow is labelled prescribes, the patient's takes.",
          axes: "none",
          view: { x: [0, 10], y: [0.3, 4] },
          elements: [
            { kind: "box", at: [2, 3.4], w: 2.8, h: 0.7, label: "doctor", step: 2 },
            { kind: "box", at: [8, 3.4], w: 2.8, h: 0.7, label: "patient", step: 2 },
            { kind: "box", at: [5, 0.9], w: 3.2, h: 0.7, label: "medicine", step: 2, tone: "good" },
            { kind: "vector", from: [2.6, 3], to: [4.2, 1.3], step: 2 },
            { kind: "vector", from: [7.4, 3], to: [5.8, 1.3], step: 2 },
            { kind: "label", at: [3, 2.15], label: "prescribes", labelAt: "w", step: 2 },
            { kind: "label", at: [7, 2.15], label: "takes", labelAt: "e", step: 2 },
          ],
        },
      },
      {
        title: "Four traps",
        points: [
          t`Trap 1: a Hindi phrase put word for word into English: 'close the light' for switch off the light.`,
          t`Trap 2: a synonym chosen by meaning: 'say the truth' for tell (or speak) the truth.`,
          t`Trap 3: a partner borrowed from a related noun: 'break a crime', because we break the law.`,
          t`Trap 4: the right noun's verb for the wrong person: 'the patient prescribed medicine'.`,
          t`The cure: find the partner, check the doer, and choose the pair you have met in good English.`,
        ],
      },
    ],
    worked: {
      prompt: t`Choose the word that fills the blank: 'Grandfather likes his tea ____, so he lets the leaves boil for a long time.' The options are strong, powerful, hard and heavy.`,
      steps: [
        t`The blank describes the tea, so tea is the partner.`,
        t`Say each option with it: strong tea, powerful tea, hard tea, heavy tea.`,
        t`Only **strong tea** is the usual pair, and long boiling does make tea strong.`,
        t`Powerful is a strength word but not tea's partner; hard tea is like the Hindi 'kadak chai'; heavy belongs to a heavy meal.`,
      ],
      answer: t`strong`,
      figure: {
        alt: "Four boxes in a column joined by downward arrows: partner: tea; strong, powerful, hard, heavy tea?; strong tea: the usual pair; powerful, hard, heavy: out.",
        axes: "none",
        view: { x: [0, 10], y: [1.7, 7.7] },
        elements: [
          { kind: "box", at: [5, 7.2], w: 8.6, h: 0.7, label: "partner: tea", step: 1 },
          { kind: "vector", from: [5, 6.8], to: [5, 6.25], step: 2 },
          { kind: "box", at: [5, 5.8], w: 8.6, h: 0.7, label: "strong, powerful, hard, heavy tea?", step: 2 },
          { kind: "vector", from: [5, 5.4], to: [5, 4.85], step: 3 },
          { kind: "box", at: [5, 4.4], w: 8.6, h: 0.7, label: "strong tea: the usual pair", step: 3, tone: "good" },
          { kind: "vector", from: [5, 4], to: [5, 3.45], step: 4 },
          { kind: "box", at: [5, 3], w: 8.6, h: 0.7, label: "powerful, hard, heavy: out", step: 4, tone: "bad" },
        ],
      },
    },
    visualSpec: t`A noun card in the middle with the options around it: dragging an option onto the card reads the pair aloud and lights it green for the usual partner or red for a mere synonym.`,
  },
  misconceptions: [
    {
      id: "C02-M1",
      mistake: "Swaps make and do: makes homework or a favour, does a mistake or progress, or uses do as an all-purpose verb for an activity that has a verb of its own (doing a protest, doing an oath).",
      remediation: "Make goes with most things we produce or say (a mistake, a promise, progress), and do usually with tasks and with a favour (homework, a favour). Many nouns have their own verb: we stage a protest and take an oath.",
      fallback: { kind: "none" },
    },
    {
      id: "C02-M2",
      mistake: "Chooses the verb by its dictionary meaning, not by custom: performing a protest or a tribute (perform = carry out), giving a favour, fulfilling a sentence, speaking an oath.",
      remediation: "A verb that means the right thing can still be the wrong partner. Say each option with the noun and keep the pair English uses: stage a protest, pay tribute, do a favour, serve a sentence, take an oath.",
      fallback: { kind: "none" },
    },
    {
      id: "C02-M3",
      mistake: "Chooses an adjective by its plain sense of strength or size: strong rain, powerful tea, a big fever, big sunshine.",
      remediation: "Strength words are not interchangeable: rain and traffic are heavy, wind and tea are strong, and a fever is high. Learn which word each noun takes.",
      fallback: { kind: "none" },
    },
    {
      id: "C02-M4",
      mistake: "Puts a Hindi phrase word for word into English: giving a protest (dharna dena), fast sunshine (tez dhoop), giving tribute (shraddhanjali dena), cutting a sentence (saza kaatna), hard tea (kadak chai), eating medicine (dawai khana).",
      remediation: "A pair that works in Hindi may not work in English: English stages a protest, pays tribute, serves a sentence, drinks strong tea and takes medicine.",
      fallback: { kind: "none" },
    },
    {
      id: "C02-M5",
      mistake: "Takes the verb that goes with the noun for the other person in the scene: the judge's verb for the prisoner (pronounced his sentence), the officer's for the cadet (administered an oath), the doctor's for the patient (prescribed medicine).",
      remediation: "One noun takes different verbs for different people: the judge passes a sentence and the prisoner serves it; an officer administers an oath and the cadet takes it. Check who the subject is.",
      fallback: { kind: "none" },
    },
    {
      id: "C02-M6",
      mistake: "Borrows the partner of a related noun: heavy sunshine (from heavy rain), showed tribute (from show respect), paid a favour (from pay a compliment), heavy tea (from a heavy meal).",
      remediation: "Each noun has its own partners, even when a neighbour's seem to fit: rain is heavy but sunshine is not; we show respect but pay tribute; we pay a compliment but do a favour.",
      fallback: { kind: "none" },
    },
  ],
  items: [
    {
      id: "C02-Q1",
      source: { kind: "pyqvault-practice", ref: "nda/fill-in-the-blanks/2019 Sep 0aa89499" },
      stem: t`Choose the word that fills the blank: 'Scores of villagers are ____ a sit-in protest against the construction of a new underpass.'`,
      verify: { kind: "value", inputs: {  }, params: { q: "protest" } },
      options: [
        { key: "A", text: t`performing`, correct: false, misconceptionId: "C02-M2", value: "performing" },
        { key: "B", text: t`staging`, correct: true, value: "staging" },
        { key: "C", text: t`giving`, correct: false, misconceptionId: "C02-M4", value: "giving" },
        { key: "D", text: t`doing`, correct: false, misconceptionId: "C02-M1", value: "doing" },
      ],
      solution: {
        steps: [
          t`The blank's partner is the noun 'a sit-in protest', and the villagers are the protesters.`,
          t`English **stages** a protest (or holds one), so staging fits.`,
          t`Performing means carrying out but is not protest's partner; giving is like the Hindi 'dharna dena'; protest has a verb of its own, so doing is wrong.`,
        ],
      },
    },
    {
      id: "C02-Q2",
      source: { kind: "authored" },
      stem: t`Choose the word that fills the blank: 'Doctors advise people to stay out of ____ sunshine between noon and three o\'clock.'`,
      verify: { kind: "value", inputs: {  }, params: { q: "sunshine" } },
      options: [
        { key: "A", text: t`heavy`, correct: false, misconceptionId: "C02-M6", value: "heavy" },
        { key: "B", text: t`fast`, correct: false, misconceptionId: "C02-M4", value: "fast" },
        { key: "C", text: t`strong`, correct: true, value: "strong" },
        { key: "D", text: t`big`, correct: false, misconceptionId: "C02-M3", value: "big" },
      ],
      solution: {
        steps: [
          t`The blank describes sunshine: sunshine is the partner.`,
          t`Sunshine is strong (or bright): strong sunshine.`,
          t`Heavy belongs to rain, not sunshine; fast is like the Hindi 'tez dhoop'; big is a size word, and sunshine is not measured by size.`,
        ],
      },
    },
    {
      id: "C02-Q3",
      source: { kind: "authored" },
      stem: t`Choose the word that fills the blank: 'On Kargil Vijay Diwas last year, the nation ____ tribute to the soldiers who died in the Kargil war.'`,
      verify: { kind: "value", inputs: {  }, params: { q: "tribute" } },
      options: [
        { key: "A", text: t`performed`, correct: false, misconceptionId: "C02-M2", value: "performed" },
        { key: "B", text: t`paid`, correct: true, value: "paid" },
        { key: "C", text: t`gave`, correct: false, misconceptionId: "C02-M4", value: "gave" },
        { key: "D", text: t`showed`, correct: false, misconceptionId: "C02-M6", value: "showed" },
      ],
      solution: {
        steps: [
          t`The partner is the noun after the blank: tribute.`,
          t`English **pays** tribute, as it pays a compliment or pays its respects.`,
          t`Gave is like the Hindi 'shraddhanjali dena'; showed belongs to respect (we show respect); performed means carried out, and tribute does not take it.`,
        ],
      },
    },
    {
      id: "C02-Q4",
      source: { kind: "authored" },
      stem: t`Choose the word that fills the blank: 'Our neighbour ____ us a big favour by watering our plants while we were away.'`,
      verify: { kind: "value", inputs: {  }, params: { q: "favour" } },
      options: [
        { key: "A", text: t`gave`, correct: false, misconceptionId: "C02-M2", value: "gave" },
        { key: "B", text: t`paid`, correct: false, misconceptionId: "C02-M6", value: "paid" },
        { key: "C", text: t`made`, correct: false, misconceptionId: "C02-M1", value: "made" },
        { key: "D", text: t`did`, correct: true, value: "did" },
      ],
      solution: {
        steps: [
          t`The partner is favour: an act done for someone.`,
          t`Favour's usual verb is do: we do someone a favour.`,
          t`We ask, owe or return a favour, and do someone one: made is the make-or-do swap, gave is chosen by meaning, and paid belongs to a compliment or a visit.`,
        ],
      },
    },
    {
      id: "C02-Q5",
      source: { kind: "authored" },
      stem: t`Choose the word that fills the blank: 'The smuggler has ____ his full sentence and walks free today.'`,
      verify: { kind: "value", inputs: {  }, params: { q: "sentence" } },
      options: [
        { key: "A", text: t`served`, correct: true, value: "served" },
        { key: "B", text: t`pronounced`, correct: false, misconceptionId: "C02-M5", value: "pronounced" },
        { key: "C", text: t`fulfilled`, correct: false, misconceptionId: "C02-M2", value: "fulfilled" },
        { key: "D", text: t`cut`, correct: false, misconceptionId: "C02-M4", value: "cut" },
      ],
      solution: {
        steps: [
          t`The partner is sentence, and the subject is the prisoner, not the judge.`,
          t`A prisoner **serves** a sentence; the judge passes or pronounces it.`,
          t`Pronounced is the judge's verb; cut is like the Hindi 'saza kaatna'; fulfilled goes with a promise or a duty, not a sentence.`,
        ],
      },
    },
    {
      id: "C02-Q6",
      source: { kind: "authored" },
      stem: t`Choose the word that fills the blank: 'At the passing-out parade, every cadet ____ an oath to serve the nation.'`,
      verify: { kind: "value", inputs: {  }, params: { q: "oath" } },
      options: [
        { key: "A", text: t`took`, correct: true, value: "took" },
        { key: "B", text: t`administered`, correct: false, misconceptionId: "C02-M5", value: "administered" },
        { key: "C", text: t`did`, correct: false, misconceptionId: "C02-M1", value: "did" },
        { key: "D", text: t`spoke`, correct: false, misconceptionId: "C02-M2", value: "spoke" },
      ],
      solution: {
        steps: [
          t`The partner is oath, and the subject is the cadet, who makes the promise.`,
          t`The person who promises **takes** (or swears) an oath; the officer who reads it out administers it.`,
          t`Administered is the officer's verb; spoke only describes saying the words; oath has a verb of its own, so did is wrong.`,
        ],
      },
    },
  ],
};
