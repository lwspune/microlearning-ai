import type { Concept } from "../../../types.ts";

const t = String.raw;

export const c02: Concept = {
  id: "C02",
  status: "approved",
  hook: {
    prompt: t`An NDA paper in 2025 asked for the meanings of 'confident' and 'confidant'. They differ by one letter. How can you tell them apart without guessing?`,
    reveal: t`Ask first what job each word does. **Confident** is an adjective, describing someone: sure of oneself. **Confidant** is a noun, naming a person: a trusted friend you tell your secrets to.`,
  },
  explanation: {
    intuition: [
      t`**Confusable words** are pairs that look or sound alike but mean different things.`,
      t`Some are one idea as a noun and a verb: **advice** is the noun, **advise** the verb.`,
      t`Some are **homophones**, words that sound the same but are spelt differently: **pail** (a bucket) and **pale** (light in colour).`,
      t`Some are near-twins in spelling and sound but not in sense: **eminent** (famous) and **imminent** (about to happen).`,
      t`NDA asks them two ways: the right word for a sentence, or the right meanings of a pair.`,
      t`The method: first find the job the word must do in the sentence, then pick the sense.`,
    ],
    formal: [
      {
        title: "Two steps, then a check",
        points: [
          t`A **part of speech** is a word's job: a **noun** names, a **verb** acts, an **adjective** describes a noun.`,
          t`Step 1: find the job the blank needs from the words around it.`,
          t`After a, an, the, his, our or an adjective, the blank usually needs a noun: the advice, a device.`,
          t`After to, will or can, or between a subject and its object, it usually needs a verb: to advise them.`,
          t`Step 2: of the words with that job, pick the one whose sense fits the sentence.`,
          t`Last, check the spelling with a memory hook, such as e for envelope in stationery.`,
        ],
      },
      {
        title: "Noun with c, verb with s",
        points: [
          t`**advice** (noun) is an opinion on what to do; **advise** (verb) is to give it.`,
          t`Say them aloud: advice ends in an s sound, advise in a z sound.`,
          t`**device** (noun) is a tool or gadget; **devise** (verb) is to plan or invent.`,
          t`**prophecy** (noun) is a prediction; **prophesy** (verb) is to predict.`,
          t`British English writes **practice** and **licence** as nouns, **practise** and **license** as verbs; American English uses practice and license for both.`,
          t`**breath** (noun) is air taken in; **breathe** (verb) is to take it in: the verb ends in e.`,
        ],
      },
      {
        title: "Affect and effect",
        points: [
          t`**affect** is usually a verb: to influence or change something (Smoking affects health).`,
          t`**effect** is usually a noun: a result (Smoking has an effect on health).`,
          t`A memory hook: RAVEN, Remember Affect is a Verb, Effect is a Noun.`,
          t`The exception: **effect** is also a verb meaning to bring about, as in to effect a change or a cure.`,
          t`So check the sense: 'influence' needs affect; 'bring about' or 'carry out' needs effect.`,
          t`**affect** as a noun, an outward show of feeling, is a psychologist's word you will rarely meet.`,
        ],
      },
      {
        title: "Sound-alikes: spelling holds the sense",
        points: [
          t`**stationary** (adj) means standing still; **stationery** (noun) is paper, pens and envelopes: e for envelope.`,
          t`**principal** means main (adj), or the head of a school, or a sum of money lent (noun).`,
          t`**principle** (noun) is a rule or belief: principle and rule both end in -le.`,
          t`**complement** is what completes a thing; **compliment** is praise: I like compliments.`,
          t`**discrete** means separate and distinct; **discreet** means careful and tactful: in discrete the t keeps the e's apart.`,
          t`**accept** (verb) is to take or agree to; **except** (usually a preposition) means apart from: ex- means out.`,
        ],
      },
      {
        title: "More sound-alikes",
        points: [
          t`**desert** is dry land with few plants, or (as a verb) to abandon; **dessert** is the sweet course: two s's for sweet stuff.`,
          t`**plane** is a flat surface or an aircraft; **plain** means simple, or a wide stretch of flat land.`,
          t`**hail** is small balls of ice that fall like rain, or (as a verb) to greet; **hale** means strong and healthy (hale and hearty).`,
          t`**pail** is a bucket; **pale** means light in colour, or weak, as in a pale imitation.`,
          t`**metal** is a hard, shiny material such as iron; **mettle** is courage and spirit: a test of one's mettle.`,
          t`**dissent** is disagreement with an official view; **descent** is a going down, or ancestry (its verb is descend); **decent** means proper.`,
        ],
      },
      {
        title: "Look-alike spellings",
        points: [
          t`**confident** (adj) means sure of oneself; **confidant** (noun) is a trusted friend you share secrets with.`,
          t`**conscious** (adj) means awake or aware; its noun is **consciousness**.`,
          t`**conscience** (noun) is the inner sense of right and wrong; **conscientious** (adj) means careful and dutiful.`,
          t`**elicit** (verb) is to draw out a reply or a fact; **illicit** (adj) means unlawful: il- means not, as in illegal.`,
          t`**appraise** is to judge the worth of; **apprise** is to inform, as in apprise him of the facts.`,
          t`**emigrate** is to leave one's country to live abroad; **immigrate** is to come into a new country: e- out, im- in.`,
        ],
      },
      {
        title: "Same root, different sense",
        points: [
          t`**eminent** means famous and respected; **imminent** means about to happen (in a minute); **immanent** means existing within.`,
          t`**historic** means important in history (a historic win); **historical** means about the past (historical records).`,
          t`**momentary** means lasting a moment; **momentous** means very important; **momentum** (noun) is the push that keeps a movement going.`,
          t`**economic** means to do with the economy; **economical** means thrifty, not wasteful: an economical car.`,
          t`**ingenious** means clever and inventive; **ingenuous** means innocent and too trusting.`,
          t`**disinterested** means impartial, with nothing to gain; **uninterested** means not interested; careful writers keep the two apart.`,
        ],
      },
    ],
    worked: {
      prompt: t`Fill both blanks, choosing from advice / advise and stationary / stationery: 'Teachers ____ us to keep our ____ ready for the exam: pens, pencils and a ruler.'`,
      steps: [
        t`Blank 1 comes after the subject 'Teachers' and before the object 'us': it needs a verb.`,
        t`The verb of the pair is advise, with s; advice, with c, is the noun.`,
        t`Blank 2 comes after 'our': it needs a noun, and the sense is pens and paper.`,
        t`Paper and pens are stationery, e for envelope; stationary means standing still.`,
      ],
      answer: t`advise; stationery`,
      figure: {
        alt: "Two columns of three boxes joined by downward arrows. Left: Teachers [1] us, after a subject, verb: advise. Right: our [2] ready, after 'our', noun: stationery.",
        axes: "none",
        view: { x: [0, 10], y: [0.8, 4.9] },
        elements: [
          { kind: "box", at: [2.5, 4.4], w: 4.4, h: 0.7, label: "Teachers [1] us", step: 1 },
          { kind: "vector", from: [2.5, 4], to: [2.5, 3.35], step: 1 },
          { kind: "box", at: [2.5, 2.95], w: 4.4, h: 0.7, label: "after a subject", step: 1 },
          { kind: "vector", from: [2.5, 2.55], to: [2.5, 1.9], step: 2 },
          { kind: "box", at: [2.5, 1.5], w: 4.4, h: 0.7, label: "verb: advise", step: 2, tone: "good" },
          { kind: "box", at: [7.5, 4.4], w: 4.4, h: 0.7, label: "our [2] ready", step: 3 },
          { kind: "vector", from: [7.5, 4], to: [7.5, 3.35], step: 3 },
          { kind: "box", at: [7.5, 2.95], w: 4.4, h: 0.7, label: "after 'our'", step: 3 },
          { kind: "vector", from: [7.5, 2.55], to: [7.5, 1.9], step: 4 },
          { kind: "box", at: [7.5, 1.5], w: 4.4, h: 0.7, label: "noun: stationery", step: 4, tone: "good" },
        ],
      },
    },
    visualSpec: t`A drag-and-drop board: each word of a pair slides into the sentence whose blank it fits, and a wrong drop shows that word's hook.`,
  },
  misconceptions: [
    {
      id: "C02-M1",
      mistake: "Gives a word the sense of its look-alike partner, or swaps the pair: takes imminent to mean famous (eminent), principal to mean a rule (principle), dissent for a going down (descent), consciousness for the sense of right and wrong (conscience); in two blanks, puts each word in the other's place.",
      remediation: "Each spelling keeps its own sense, so learn the pair together with its hook: imminent (in a minute) is about to happen, a principle is a rule, descent goes down, conscience judges right and wrong.",
      fallback: { kind: "none" },
    },
    {
      id: "C02-M2",
      mistake: "Writes the noun's spelling where the sentence needs a verb: 'members device a gadget', 'I advice you', 'the storm will effect the coast' for influence.",
      remediation: "After to, will or a subject, the blank needs a verb: devise, advise, and affect for 'influence'. Device, advice and effect (a result) are nouns.",
      fallback: { kind: "ext", topic: "parts of speech" },
    },
    {
      id: "C02-M3",
      mistake: "Writes a verb or an adjective where the sentence needs a noun: 'a simple devise', 'their descend', 'his conscious troubled him'.",
      remediation: "After a, the, his or their, the blank needs a noun: device, descent, conscience. Devise and descend are verbs, and conscious is an adjective.",
      fallback: { kind: "ext", topic: "parts of speech" },
    },
    {
      id: "C02-M4",
      mistake: "Learns 'affect is the verb, effect the noun' with no exception, so writes affect for 'bring about' or 'carry out' (affect repairs).",
      remediation: "Affect is usually the verb, but effect is a verb too, meaning to bring about or carry out: effect a change, effect repairs.",
      fallback: { kind: "none" },
    },
    {
      id: "C02-M5",
      mistake: "Mixes the word with a third look-alike from the same family: imminent with immanent (existing within), principal with principality (a state ruled by a prince), descent with decent, conscience with conscientious.",
      remediation: "A family of look-alikes can have three members, each with its own sense: immanent means existing within, decent means proper, conscientious means careful, and a principality is a prince's state.",
      fallback: { kind: "none" },
    },
    {
      id: "C02-M6",
      mistake: "Takes the word's usual company for its meaning: because one hears of imminent danger, thinks imminent means dangerous.",
      remediation: "Imminent means about to happen; any danger comes from the noun it describes. An imminent holiday is not dangerous.",
      fallback: { kind: "none" },
    },
    {
      id: "C02-M7",
      mistake: "Knows only the commonest sense of a word and forces it on every sentence: thinks principal always means the head of a school.",
      remediation: "Many words have more than one sense, so let the sentence choose. Beside a loan and its interest, the principal is the sum of money lent.",
      fallback: { kind: "none" },
    },
  ],
  items: [
    {
      id: "C02-Q1",
      source: { kind: "pyqvault-practice", ref: "nda/vocabulary/2023 Sep 32dcd770" },
      stem: t`'The monsoon's arrival in Kerala is **imminent**.' Here, imminent means`,
      verify: { kind: "value", inputs: {  }, params: { q: "imminent" } },
      options: [
        { key: "A", text: t`about to happen`, correct: true, value: "about_to_happen" },
        { key: "B", text: t`famous and respected`, correct: false, misconceptionId: "C02-M1", value: "famous_respected" },
        { key: "C", text: t`existing within; inherent`, correct: false, misconceptionId: "C02-M5", value: "existing_within" },
        { key: "D", text: t`dangerous or harmful`, correct: false, misconceptionId: "C02-M6", value: "dangerous" },
      ],
      solution: {
        steps: [
          t`Imminent means about to happen: the monsoon will reach Kerala very soon.`,
          t`Eminent means famous, and immanent means existing within.`,
          t`'Dangerous' is only the company imminent often keeps (imminent danger), not its meaning.`,
        ],
      },
    },
    {
      id: "C02-Q2",
      source: { kind: "pyqvault-practice", ref: "nda/vocabulary/2023 Sep 90da30f0" },
      stem: t`Choose the words that fill the blanks: 'Every year, our science club members ____ a simple ____ for measuring rainfall.'`,
      verify: { kind: "value", inputs: {  }, params: { q: "devise" } },
      options: [
        { key: "A", text: t`device … devise`, correct: false, misconceptionId: "C02-M1", value: "device_devise" },
        { key: "B", text: t`device … device`, correct: false, misconceptionId: "C02-M2", value: "device_device" },
        { key: "C", text: t`devise … devise`, correct: false, misconceptionId: "C02-M3", value: "devise_devise" },
        { key: "D", text: t`devise … device`, correct: true, value: "devise_device" },
      ],
      solution: {
        steps: [
          t`Blank 1 comes after the subject 'members' and before an object: it needs the verb devise, to plan or invent.`,
          t`Blank 2 comes after 'a simple': it needs the noun device, a gadget.`,
          t`So the blanks take devise, then device.`,
        ],
      },
    },
    {
      id: "C02-Q3",
      source: { kind: "authored" },
      stem: t`Choose the words that fill the blanks: 'The storm will ____ the whole coast, and engineers hope to ____ repairs within a week.'`,
      verify: { kind: "value", inputs: {  }, params: { q: "affect" } },
      options: [
        { key: "A", text: t`affect … affect`, correct: false, misconceptionId: "C02-M4", value: "affect_affect" },
        { key: "B", text: t`affect … effect`, correct: true, value: "affect_effect" },
        { key: "C", text: t`effect … affect`, correct: false, misconceptionId: "C02-M1", value: "effect_affect" },
        { key: "D", text: t`effect … effect`, correct: false, misconceptionId: "C02-M2", value: "effect_effect" },
      ],
      solution: {
        steps: [
          t`Blank 1 means 'influence' the coast: that is the verb affect.`,
          t`Blank 2 means 'carry out' the repairs: that is effect used as a verb, as in effect a change.`,
          t`So the blanks take affect, then effect.`,
        ],
      },
    },
    {
      id: "C02-Q4",
      source: { kind: "pyqvault-practice", ref: "nda/vocabulary/2023 Sep 20049d84" },
      stem: t`'Ravi paid back the **principal** and the interest on his loan.' Here, principal means`,
      verify: { kind: "value", inputs: {  }, params: { q: "principal" } },
      options: [
        { key: "A", text: t`the head of a school or college`, correct: false, misconceptionId: "C02-M7", value: "school_head" },
        { key: "B", text: t`a moral rule or basic truth`, correct: false, misconceptionId: "C02-M1", value: "moral_rule" },
        { key: "C", text: t`the sum of money lent`, correct: true, value: "sum_lent" },
        { key: "D", text: t`a state ruled by a prince`, correct: false, misconceptionId: "C02-M5", value: "princely_state" },
      ],
      solution: {
        steps: [
          t`Beside a loan and its interest, the sense needed is money.`,
          t`The principal of a loan is the sum of money lent, on which interest is paid.`,
          t`A principle is a rule, and a principality is a state ruled by a prince.`,
        ],
      },
    },
    {
      id: "C02-Q5",
      source: { kind: "pyqvault-practice", ref: "nda/vocabulary/2023 Sep cd0baa52" },
      stem: t`Choose the word that fills the blank: 'The climbers began their ____ from the summit before dark.'`,
      verify: { kind: "value", inputs: {  }, params: { q: "descent" } },
      options: [
        { key: "A", text: t`decent`, correct: false, misconceptionId: "C02-M5", value: "decent" },
        { key: "B", text: t`dissent`, correct: false, misconceptionId: "C02-M1", value: "dissent" },
        { key: "C", text: t`descend`, correct: false, misconceptionId: "C02-M3", value: "descend" },
        { key: "D", text: t`descent`, correct: true, value: "descent" },
      ],
      solution: {
        steps: [
          t`After 'their' the blank needs a noun, so the verb descend and the adjective decent are out.`,
          t`Of the nouns, descent is a going down; dissent is disagreement.`,
          t`The climbers go down from the summit: the answer is descent.`,
        ],
      },
    },
    {
      id: "C02-Q6",
      source: { kind: "pyqvault-practice", ref: "nda/vocabulary/2023 Sep d4d27746" },
      stem: t`Choose the word that fills the blank: 'After lying to his friend, Arjun could not sleep: his ____ troubled him.'`,
      verify: { kind: "value", inputs: {  }, params: { q: "conscience" } },
      options: [
        { key: "A", text: t`consciousness`, correct: false, misconceptionId: "C02-M1", value: "consciousness" },
        { key: "B", text: t`conscious`, correct: false, misconceptionId: "C02-M3", value: "conscious" },
        { key: "C", text: t`conscience`, correct: true, value: "conscience" },
        { key: "D", text: t`conscientious`, correct: false, misconceptionId: "C02-M5", value: "conscientious" },
      ],
      solution: {
        steps: [
          t`After 'his' the blank needs a noun, so the adjectives conscious and conscientious are out.`,
          t`Of the nouns, conscience is the sense of right and wrong; consciousness is awareness.`,
          t`A lie troubles one's sense of right and wrong: the answer is conscience.`,
        ],
      },
    },
  ],
};
