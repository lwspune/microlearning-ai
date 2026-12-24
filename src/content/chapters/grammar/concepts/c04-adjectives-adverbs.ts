import type { Concept } from "../../../types.ts";

const t = String.raw;

export const c04: Concept = {
  id: "C04",
  status: "approved",
  hook: {
    prompt: t`A notice on the office board says: *Our new manager is hardly working.* Is that praise?`,
    reveal: t`No. **Hardly** means almost not, so the notice says the manager barely works. For praise, write *is working hard*: **hard** is itself the adverb.`,
  },
  explanation: {
    intuition: [
      t`An **adjective** describes a noun: *a brave soldier*, *the soldier is brave*.`,
      t`An **adverb** describes a verb, an adjective or another adverb: *ran quickly*, *very brave*, *quite slowly*.`,
      t`To choose between them, ask what the word describes: the action, or the person or thing.`,
      t`Most adjectives, and many adverbs, have three **degrees**: *tall, taller, tallest*.`,
      t`A few words break the pattern: *good, better, best*; and *senior* takes *to*, not *than*.`,
      t`In careful English some words, such as *unique*, are not compared: a thing is unique or it is not.`,
    ],
    formal: [
      {
        title: "Adjective or adverb",
        points: [
          t`An adjective tells which, what kind or how many: a **red** car, **three** books.`,
          t`An adverb tells how, when, where or how much: she spoke **softly**, he came **yesterday**.`,
          t`In *He dry-cleaned my coat nicely* (NDA 2024), *nicely* tells how he cleaned it: an adverb.`,
          t`Many adverbs are an adjective plus -ly: *soft, softly*; *careful, carefully*.`,
          t`Not every -ly word is an adverb: *friendly*, *lovely* and *lonely* are adjectives.`,
          t`**Good** is an adjective and **well** its adverb: *a good singer sings well*; but *I am well* means healthy.`,
        ],
      },
      {
        title: "After linking verbs",
        points: [
          t`A **linking verb** joins a subject to a word that describes the subject.`,
          t`Linking verbs include *be, seem, become, look, feel, smell, taste* and *sound*.`,
          t`After them, use an adjective: *the flowers smell sweet*, *she looks happy*.`,
          t`Test: put *is* in its place. *The soup is salty* makes sense, so write *the soup tastes salty*.`,
          t`When *look* or *feel* names an action, use an adverb: *she looked angrily at the thief*.`,
        ],
      },
      {
        title: "Same form, different meaning",
        points: [
          t`*Hard, fast, late, early* and *high* are adjectives and adverbs in the same form.`,
          t`So write *work hard*, *run fast*, *come late*; *fastly* is not standard English.`,
          t`**Hardly** means scarcely: *I could hardly hear him* means I almost could not.`,
          t`**Lately** means recently: *Have you seen her lately?*`,
          t`**Nearly** means almost, and **highly** means very much: *nearly ten*, *highly paid*.`,
        ],
      },
      {
        title: "Order of adjectives",
        points: [
          t`Several adjectives before one noun go in a set order: **opinion** first, then facts.`,
          t`The facts usually run: size, age, colour, origin, material.`,
          t`So we say *a lovely small old black Indian leather bag*.`,
          t`*A black small bag* sounds wrong: size comes before colour, so write *a small black bag*.`,
          t`A word naming the noun's purpose sits right before it: *a new sleeping bag*.`,
          t`Words such as *the, my, these*, and numbers, come before them all: *my two little sisters*.`,
        ],
        figure: {
          alt: "Seven boxes in a column, joined by arrows from top to bottom: opinion: lovely, size: small, age: old, colour: black, origin: Indian, material: leather, and last noun: bag.",
          axes: "none",
          view: { x: [0.6, 5.4], y: [0.45, 7.1] },
          elements: [
            { kind: "box", at: [3, 6.6], w: 3.6, h: 0.6, label: "opinion: lovely", tone: "accent", step: 1 },
            { kind: "box", at: [3, 5.65], w: 3.6, h: 0.6, label: "size: small", tone: "muted", step: 2 },
            { kind: "vector", from: [3, 6.3], to: [3, 5.95], tone: "muted", step: 2 },
            { kind: "box", at: [3, 4.7], w: 3.6, h: 0.6, label: "age: old", tone: "muted", step: 2 },
            { kind: "vector", from: [3, 5.35], to: [3, 5], tone: "muted", step: 2 },
            { kind: "box", at: [3, 3.75], w: 3.6, h: 0.6, label: "colour: black", tone: "muted", step: 2 },
            { kind: "vector", from: [3, 4.4], to: [3, 4.05], tone: "muted", step: 2 },
            { kind: "box", at: [3, 2.8], w: 3.6, h: 0.6, label: "origin: Indian", tone: "muted", step: 2 },
            { kind: "vector", from: [3, 3.45], to: [3, 3.1], tone: "muted", step: 2 },
            { kind: "box", at: [3, 1.85], w: 3.6, h: 0.6, label: "material: leather", tone: "muted", step: 2 },
            { kind: "vector", from: [3, 2.5], to: [3, 2.15], tone: "muted", step: 2 },
            { kind: "box", at: [3, 0.9], w: 3.6, h: 0.6, label: "noun: bag", tone: "good", step: 3 },
            { kind: "vector", from: [3, 1.55], to: [3, 1.2], tone: "muted", step: 3 },
          ],
        },
      },
      {
        title: "Three degrees of comparison",
        points: [
          t`The **positive** degree is the plain form, often with *as ... as*: *Ravi is as tall as Amit*.`,
          t`The **comparative** sets two against each other, with *than*: *Ravi is taller than Amit*.`,
          t`The **superlative** picks one out of three or more, with *the*: *Ravi is the tallest in the class*.`,
          t`Careful English uses the comparative for a pair: *the taller of the two brothers*.`,
          t`When *one of* picks out the top few, use the superlative and a plural noun: *one of the oldest forts*.`,
        ],
      },
      {
        title: "Forming the degrees",
        points: [
          t`Most one-syllable words add -er and -est: *tall, taller, tallest*.`,
          t`Two-syllable words ending in -y change y to i: *happy, happier, happiest*.`,
          t`Most longer words take *more* and *most*: *useful, more useful, most useful*.`,
          t`Irregular forms: *good* and *well* give *better, best*; *bad, badly* and *ill* give *worse, worst*.`,
          t`Also irregular: *many* and *much* give *more, most*; *little* gives *less, least*.`,
          t`Use one sign of comparison, never two: *more better* and *most best* are wrong.`,
        ],
      },
      {
        title: "One against the rest",
        points: [
          t`To set one thing against all the others of its kind, there are three ways.`,
          t`Superlative: *Everest is the highest mountain in the world.*`,
          t`Comparative: *Everest is higher than any other mountain in the world.*`,
          t`Positive: *No other mountain in the world is as high as Everest.*`,
          t`Keep **other**: *higher than any mountain* would compare Everest with itself.`,
          t`Compare like with like: *the population of Pune is smaller than that of Mumbai*.`,
        ],
      },
      {
        title: "No than, no more",
        points: [
          t`**Senior, junior, superior, inferior** and **prior** come from Latin comparatives and take **to**, not *than*.`,
          t`So: *she is senior to me by two years*; *this cloth is superior to that*.`,
          t`They are comparatives already, so they take no *more*: not *more superior*.`,
          t`**Prefer** and **preferable** take *to* as well: *I prefer seafood to Mediterranean food* (NDA 2020); with two infinitives, *prefer to walk rather than drive*.`,
          t`**Unique, perfect, complete** and **ideal** already name a limit, so careful English does not compare them.`,
          t`Write *almost unique* or *nearly perfect*, not *most unique*.`,
        ],
      },
      {
        title: "Pairs that are easily confused",
        points: [
          t`**Elder** and **eldest** are for people, mostly in one family: *my elder sister*, *the eldest of the three*.`,
          t`*Elder* does not take *than*: *my sister is two years older than Ravi*.`,
          t`**Older** and **oldest** suit people and things alike: *the oldest fort in the state*.`,
          t`**Farther** is for distance only; **further** is for distance or more: *further details*.`,
          t`**Fewer** goes with counted plurals (*fewer students*), **less** with things not counted (*less water*); time, money and distance take *less*: *less than ten kilometres*.`,
          t`**Later** and **latest** are about time; **latter** and **last** are about order: *the latter of the two*.`,
        ],
      },
      {
        title: "Placing only and even",
        points: [
          t`In careful writing, **only** and **even** go just before the word they limit; moving them changes the sense.`,
          t`*Only Asha has two pens*: nobody else has two.`,
          t`*Asha has only two pens*: she has no more than two.`,
          t`*Even Asha failed*: she was the least likely to fail. In *Asha failed even the easy test*, the test is the surprise.`,
        ],
      },
    ],
    worked: {
      prompt: t`Correct the sentence: *Asha sings good and is the most cleverest girl in her class.*`,
      steps: [
        t`*Sings* is an action verb, and the next word tells how she sings: it must be an adverb.`,
        t`The adverb of *good* is *well*, so write *sings well*.`,
        t`*Cleverest* is already a superlative, so the extra *most* must go.`,
        t`One girl is picked out of the whole class, so the superlative is right: *the cleverest girl*.`,
      ],
      answer: t`Asha sings well and is the cleverest girl in her class.`,
    },
    visualSpec: t`A row of adjective cards to drag into order before a noun, and a three-step ladder from tall to taller to tallest.`,
  },
  misconceptions: [
    {
      id: "C04-M1",
      mistake: "Uses an adjective to describe an action: sings sweet, did it nice.",
      remediation: "A word that tells how something is done describes the verb, so it must be an adverb: she sings sweetly, he did it nicely.",
      fallback: { kind: "none" },
    },
    {
      id: "C04-M2",
      mistake: "Thinks every verb takes an adverb, so puts an -ly word after a linking verb (tastes deliciously) and finds looks smart wrong.",
      remediation: "After a linking verb such as be, look, seem, feel, smell or taste, the word describes the subject, so use an adjective: it tastes delicious, he looks smart.",
      fallback: { kind: "none" },
    },
    {
      id: "C04-M3",
      mistake: "Thinks adding -ly to hard, late or fast gives its adverb with the same meaning (worked hardly, came lately), so finds work hard or walk fast wrong.",
      remediation: "Hard, fast and late are adverbs as they stand: work hard, walk fast. Hardly means scarcely, lately means recently, and fastly is not standard English.",
      fallback: { kind: "none" },
    },
    {
      id: "C04-M4",
      mistake: "Uses than after senior, junior, superior, inferior or prior (senior than, superior than).",
      remediation: "These Latin comparatives take to, not than: senior to Captain Sen, superior to his old one.",
      fallback: { kind: "none" },
    },
    {
      id: "C04-M5",
      mistake: "Doubles the comparison: puts more or most before a form that is already comparative or superlative (more superior, most best, most oldest).",
      remediation: "Use one sign of comparison only: better, not more better; the oldest, not the most oldest. Superior is already a comparative, so it takes no more.",
      fallback: { kind: "none" },
    },
    {
      id: "C04-M6",
      mistake: "Compares an adjective that names a limit, such as unique or perfect (the most unique).",
      remediation: "Unique means the only one of its kind, so it has no degrees. To praise one essay above the rest, say the best.",
      fallback: { kind: "none" },
    },
    {
      id: "C04-M7",
      mistake: "Uses elder like older or senior: with than, or for things (elder than Captain Sen, the eldest monument).",
      remediation: "Elder and eldest are for people, mostly in one family, before a noun: my elder sister. With than, and for things, use older and oldest.",
      fallback: { kind: "none" },
    },
    {
      id: "C04-M8",
      mistake: "Thinks farther and further are always interchangeable, so uses farther to mean more (farther proof).",
      remediation: "Farther is for distance only. To mean more or additional, use further: further proof, further details.",
      fallback: { kind: "none" },
    },
    {
      id: "C04-M9",
      mistake: "Uses the comparative where one is picked out of three or more (the better of all, the older of all monuments).",
      remediation: "The comparative sets two against each other. When one is picked out of three or more, use the superlative: the best of all the essays, the oldest monument.",
      fallback: { kind: "none" },
    },
    {
      id: "C04-M10",
      mistake: "Lines adjectives up in any order (woollen black new coat, silk red beautiful scarf).",
      remediation: "Adjectives go opinion first, then size, age, colour, origin and material: a beautiful red silk scarf, a new black woollen coat.",
      fallback: { kind: "none" },
    },
  ],
  items: [
    {
      id: "C04-Q1",
      source: { kind: "authored" },
      stem: t`Which one of the following sentences is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "adj_adv" } },
      options: [
        { key: "A", text: t`The halwa Meera made tastes deliciously.`, correct: false, misconceptionId: "C04-M2", value: "tastes_deliciously" },
        { key: "B", text: t`The cadets worked hardly all night on the model.`, correct: false, misconceptionId: "C04-M3", value: "worked_hardly" },
        { key: "C", text: t`The milk in this jug smells sour.`, correct: true, value: "smells_sour" },
        { key: "D", text: t`Rahul sings very sweet at every function.`, correct: false, misconceptionId: "C04-M1", value: "sings_sweet" },
      ],
      solution: {
        steps: [
          t`After a linking verb such as smells, use an adjective: the milk smells sour.`,
          t`Sings is an action, so it needs the adverb: sings very sweetly.`,
          t`Tastes is a linking verb, so write tastes delicious; and worked hard, since hardly means scarcely.`,
        ],
      },
    },
    {
      id: "C04-Q2",
      source: { kind: "authored" },
      stem: t`Choose the right words for the blank: Major Rao joined the regiment three years before Captain Sen, so he is ______ Captain Sen.`,
      verify: { kind: "value", inputs: {  }, params: { q: "senior" } },
      options: [
        { key: "A", text: t`senior than`, correct: false, misconceptionId: "C04-M4", value: "senior_than" },
        { key: "B", text: t`elder than`, correct: false, misconceptionId: "C04-M7", value: "elder_than" },
        { key: "C", text: t`more superior to`, correct: false, misconceptionId: "C04-M5", value: "more_superior" },
        { key: "D", text: t`senior to`, correct: true, value: "senior_to" },
      ],
      solution: {
        steps: [
          t`Joining earlier makes Major Rao senior, and *senior* is a Latin comparative, so it takes *to*: *senior to Captain Sen*.`,
          t`*Elder* is about age, mostly in a family, and does not take *than*.`,
          t`*Superior* is already a comparative, so *more superior* compares twice.`,
        ],
      },
    },
    {
      id: "C04-Q3",
      source: { kind: "authored" },
      stem: t`Choose the right words for the blank: Of all the essays sent in for the contest, Priya's was ______.`,
      verify: { kind: "value", inputs: {  }, params: { q: "essays" } },
      options: [
        { key: "A", text: t`the most best`, correct: false, misconceptionId: "C04-M5", value: "the_most_best" },
        { key: "B", text: t`the most unique`, correct: false, misconceptionId: "C04-M6", value: "the_most_unique" },
        { key: "C", text: t`the best`, correct: true, value: "the_best" },
        { key: "D", text: t`the better`, correct: false, misconceptionId: "C04-M9", value: "the_better" },
      ],
      solution: {
        steps: [
          t`Priya's essay is picked out of all the essays, more than two, so the superlative is needed.`,
          t`The superlative of good is best: the best.`,
          t`The most best doubles the superlative, and unique cannot be compared.`,
        ],
      },
    },
    {
      id: "C04-Q4",
      source: { kind: "authored" },
      stem: t`Find the part of the sentence that has an error: (a) Ravi looks smart (b) in his woollen black new coat (c) and walks very fast. If there is no error, choose No error.`,
      verify: { kind: "value", inputs: {  }, params: { q: "coat" } },
      options: [
        { key: "A", text: t`(a) Ravi looks smart`, correct: false, misconceptionId: "C04-M2", value: "a" },
        { key: "B", text: t`(b) in his woollen black new coat`, correct: true, value: "b" },
        { key: "C", text: t`(c) and walks very fast`, correct: false, misconceptionId: "C04-M3", value: "c" },
        { key: "D", text: t`No error`, correct: false, misconceptionId: "C04-M10", value: "no_error" },
      ],
      solution: {
        steps: [
          t`Looks is a linking verb, so the adjective smart is right; fast is itself an adverb, so walks very fast is right.`,
          t`The adjectives before coat must run age, colour, material: new, black, woollen.`,
          t`So the error is in his woollen black new coat; write in his new black woollen coat.`,
        ],
      },
    },
    {
      id: "C04-Q5",
      source: { kind: "authored" },
      stem: t`Which one of the following sentences is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "lately" } },
      options: [
        { key: "A", text: t`Kiran's new bat is superior than his old one.`, correct: false, misconceptionId: "C04-M4", value: "superior_than" },
        { key: "B", text: t`I have not seen Kiran at the club lately.`, correct: true, value: "seen_lately" },
        { key: "C", text: t`The bank has asked Kiran for farther proof of address.`, correct: false, misconceptionId: "C04-M8", value: "farther_proof" },
        { key: "D", text: t`Kiran wore a silk red beautiful scarf to the dinner.`, correct: false, misconceptionId: "C04-M10", value: "silk_red_beautiful" },
      ],
      solution: {
        steps: [
          t`Lately means recently, and it fits: I have not seen Kiran at the club lately.`,
          t`Farther is for distance only; for more proof, write further proof.`,
          t`The scarf needs opinion, colour, material: a beautiful red silk scarf; and superior takes to.`,
        ],
      },
    },
    {
      id: "C04-Q6",
      source: { kind: "pyqvault-practice", ref: "nda/grammar/2024 Sep 545b7344" },
      stem: t`Choose the right words to complete the sentence: We saw ______.`,
      verify: { kind: "value", inputs: {  }, params: { q: "monument" } },
      options: [
        { key: "A", text: t`the oldest monument in the city`, correct: true, value: "oldest" },
        { key: "B", text: t`the eldest monument in the city`, correct: false, misconceptionId: "C04-M7", value: "eldest" },
        { key: "C", text: t`the most oldest of all monuments in the city`, correct: false, misconceptionId: "C04-M5", value: "most_oldest" },
        { key: "D", text: t`the older of all monuments in the city`, correct: false, misconceptionId: "C04-M9", value: "older_of_all" },
      ],
      solution: {
        steps: [
          t`One monument is picked out of all those in the city, so the superlative is needed: the oldest.`,
          t`Eldest is for people, not for things.`,
          t`The most oldest doubles the superlative, and older is a comparative, for two.`,
        ],
      },
    },
  ],
};
