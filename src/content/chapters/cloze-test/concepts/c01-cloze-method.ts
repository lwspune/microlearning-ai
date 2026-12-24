import type { Concept } from "../../../types.ts";

const t = String.raw;

export const c01: Concept = {
  id: "C01",
  status: "approved",
  hook: {
    prompt: t`NDA 2024 (Sep) opened a passage: 'Most of our food comes from agriculture, so we tend to believe that it is ____ of natural biota. This is not true.' (**Biota** means the living things of a place.) The passage goes on to say that wild plants carry strengths that farm crops lose. Does the blank take independent, dependent, relevant or consequent?`,
    reveal: t`Independent. By meaning alone, its own sentence could take independent or dependent, but the next one, 'This is not true', shows the blank holds a false belief. The passage argues that farming relies on wild nature, so the false belief is that food is independent of it. 'Dependent' would also need 'on', not 'of'. The neighbouring sentence decided the blank.`,
  },
  explanation: {
    intuition: [
      t`A **cloze passage** is a paragraph with some words taken out; you choose the word that fits each gap.`,
      t`NDA papers set a passage with several blanks, and four options for each blank.`,
      t`Each blank is a small reading question: the word must fit the passage, not just its own sentence.`,
      t`The clues sit in the words around the blank: before it, after it, and often a sentence away.`,
      t`So read the whole passage first, then fill each blank from its neighbours, then reread the passage.`,
      t`The right word fits two ways at once: the sentence's grammar and the passage's sense.`,
    ],
    formal: [
      {
        title: "Read the whole passage first",
        points: [
          t`Read the passage once from start to end before filling any blank; skip over the gaps.`,
          t`Find its **topic**: what the passage is about.`,
          t`Find its **tone**: the writer's attitude to the topic, such as approving, critical, worried or neutral.`,
          t`Find its **line of argument**: the path of its ideas, a claim, its reasons, and any turn to the opposite.`,
          t`Example: a passage that begins 'Many hoped the new dam would help' and ends with flooded villages turns from hope to regret.`,
          t`Every blank must agree with the topic, the tone and the line you have found.`,
        ],
      },
      {
        title: "Read around each blank",
        points: [
          t`For each blank, read its whole sentence, not just the words on either side of the gap.`,
          t`Then read the sentence before it and the sentence after it; the clue often sits next door.`,
          t`Example: 'The chief guest's speech was ____. Half the audience had left before he finished.'`,
          t`The second sentence decides the first: the speech was dull or long, not inspiring.`,
          t`Words after the blank count too: a noun it describes, a preposition it needs, a colon that explains it.`,
        ],
      },
      {
        title: "Predict before you look",
        points: [
          t`Before reading the options, guess what kind of word the gap needs.`,
          t`**Part of speech**, the job a word does: 'a ____ decision' needs an adjective; 'she smiled ____' needs an adverb.`,
          t`**Positive or negative**: does the gap praise or blame? The tone and the nearby facts tell you.`,
          t`**Turn or continue**: does the gap carry the earlier idea on, or go against it?`,
          t`Example: 'Though the road was ____, the bus arrived on time.' Predict a negative adjective, such as rough or flooded.`,
          t`Then take the option closest to your guess; if none is close, look at the clues again.`,
        ],
      },
      {
        title: "Signals that turn or continue",
        points: [
          t`**Turners**: but, however, yet, although, instead, and 'in fact' after what people expected; the next idea goes against the last.`,
          t`Example: 'She had trained for months, yet she ran ____.' The turner points to slowly, not fast.`,
          t`**Continuers**: and, also, too, and a colon carry the sense on; because and since come before a reason; so and therefore come before a result.`,
          t`Example: 'The shop was cheap and friendly, so it was always ____.' The result points to busy or crowded.`,
          t`**A repeated idea**: writers often say a thing twice in other words, so the blank may restate an earlier phrase.`,
          t`Example: 'Arjun is always ____. He has not once arrived late.' The second sentence restates it: punctual.`,
        ],
      },
      {
        title: "Word partners and tone",
        points: [
          t`A **collocation** is a pair of words that habitually go together: take part, make progress, heavy rain, keep a promise.`,
          t`A near-synonym in the pair sounds wrong to a careful reader: 'strong rain' and 'do progress'.`,
          t`So find the blank's partner word, the verb before it or the noun after it, and ask which option it takes.`,
          t`**Tone** decides between words of similar sense: 'confident' praises, 'arrogant' blames; 'thrifty' praises, 'mean' blames.`,
          t`An admiring passage takes the praising word; a critical passage takes the blaming one.`,
        ],
      },
      {
        title: "Test, reread, avoid the traps",
        points: [
          t`Put your choice into the gap and read the whole sentence: it must be correct English and make sense.`,
          t`**Trap 1**: an option that fits its own sentence but clashes with a neighbouring sentence or the tone.`,
          t`**Trap 2**: the right meaning in the wrong form: 'she spoke confident' needs the adverb 'confidently'.`,
          t`**Trap 3**: a word from the passage's topic, like a farming word in a farming passage, that misses the blank's sense.`,
          t`Some blanks are settled by grammar alone, such as an article or a preposition; the next concept sorts blanks into the two kinds.`,
          t`Last, reread the finished passage: it should read smoothly from start to end.`,
        ],
      },
    ],
    worked: {
      prompt: t`'Ravi had practised for the district chess final every evening for a month. Yet on the day he played ____ in the first game and lost it in twenty moves. He did not give up, though, and won his next four games.' Choose: (a) brilliantly, (b) poor, (c) poorly, (d) checkmate.`,
      steps: [
        t`Read the whole passage: a chess player, a month of practice, a bad start, then a comeback.`,
        t`Read around the blank: 'Yet' turns away from the practice, and 'lost it in twenty moves' follows.`,
        t`Predict: the gap says how he played, so an adverb, and a negative one.`,
        t`Test: 'brilliantly' ignores 'Yet'; 'poor' is an adjective, but 'played' needs an adverb; 'checkmate' is a chess word with no sense here.`,
        t`Reread: he practised hard, yet played poorly and lost, then won four. The passage holds together.`,
      ],
      answer: t`(c) poorly`,
    },
    visualSpec: t`A passage card: tapping a blank lights up the sentences either side and underlines their clue words (however, because, a partner verb), and an option dropped into the gap shows whether it fits the grammar and the sense.`,
  },
  misconceptions: [
    {
      id: "C01-M1",
      mistake: "Reads only the blank's own sentence and picks a word that fits it but clashes with the sentence before or after: nutritious where the next sentence says that view is changing, discouraged where the next shows her writing every month.",
      remediation: "Read the sentence before and the sentence after each blank. A word that fits its own sentence but clashes with its neighbours is wrong.",
      fallback: { kind: "none" },
    },
    {
      id: "C01-M2",
      mistake: "Misses a signal that turns the sense (however, yet, in fact after an expectation, once ... today) and carries the earlier idea on: forgotten after 'Today that view is changing', slight after 'In fact', spread for a belief the passage shows giving way.",
      remediation: "Watch for turners: however, but, yet, although, in fact after an expectation, and a move from then to today. A turner sets two ideas against each other, so the blank goes against the idea on the other side of the turner.",
      fallback: { kind: "none" },
    },
    {
      id: "C01-M3",
      mistake: "Misses a reason or result link (because, so, a colon) and picks a word the reason contradicts: risky for a crop that can survive a weak monsoon.",
      remediation: "Because gives the reason for the blank; so gives its result; a colon explains it. The words after them must agree with the blank, not contradict it.",
      fallback: { kind: "none" },
    },
    {
      id: "C01-M4",
      mistake: "Chooses by meaning alone and takes the right idea in the wrong part of speech: an adverb or a noun where an adjective is needed (badly food, she was persistence), an adjective where a noun is needed (pay careful to).",
      remediation: "Put the option into the gap and read the sentence. It must be the part of speech the gap needs: an adjective before a noun, a noun after 'pay'.",
      fallback: { kind: "none" },
    },
    {
      id: "C01-M5",
      mistake: "Picks a near-synonym that does not go with the blank's partner word: pay notice (we take notice), a belief that has expired (documents expire; beliefs fade).",
      remediation: "Many words come in fixed pairs, called collocations: pay attention, take notice, heavy rain. Check which option the partner word takes.",
      fallback: { kind: "none" },
    },
    {
      id: "C01-M6",
      mistake: "Ignores the passage's tone and picks a word whose shade clashes with it: obstinate for an admired teacher, alarming for good news, lowly for a crop the farmers value.",
      remediation: "Words of similar sense can praise or blame. Decide the passage's tone first, then take the word whose shade matches it.",
      fallback: { kind: "none" },
    },
    {
      id: "C01-M7",
      mistake: "Picks a word tied to the passage's topic that does not fit the blank's sense: irrigated in a farming passage, fines or damaging in a road-accident passage, graduated in a school passage.",
      remediation: "A word that belongs to the topic is not enough. Ask what the blank itself must say, then check that the option says it.",
      fallback: { kind: "none" },
    },
  ],
  items: [
    {
      id: "C01-Q1",
      source: { kind: "authored" },
      stem: t`Choose the word that best fills blank (1) in this passage. 'For centuries, millets such as ragi and jowar were among the main grains of the Deccan. They can grow on poor soil and need little water. After the 1960s, however, many farmers turned to rice and wheat, which the government bought at fixed prices. Millets came to be seen as ____ (1) food. Today that view is changing: doctors point out that millets are rich in fibre and minerals, and city families have begun to buy ragi flour again. Farmers in dry districts, too, now value millets as a ____ (2) crop, because a crop that needs little water can survive a weak monsoon.'`,
      verify: { kind: "value", inputs: {  }, params: { q: "millet_view" } },
      options: [
        { key: "A", text: t`nutritious`, correct: false, misconceptionId: "C01-M1", value: "nutritious" },
        { key: "B", text: t`inferior`, correct: true, value: "inferior" },
        { key: "C", text: t`badly`, correct: false, misconceptionId: "C01-M4", value: "badly" },
        { key: "D", text: t`irrigated`, correct: false, misconceptionId: "C01-M7", value: "irrigated" },
      ],
      solution: {
        steps: [
          t`The sentence before turns ('however'): farmers left millets for rice and wheat. The sentence after says 'that view is changing'.`,
          t`So the blank holds the old, low view of millets, the one now changing: **inferior**.`,
          t`'Nutritious' fits its own sentence but is the doctors' new view, not the old one; 'irrigated' is a farming word that does not suit a crop needing little water.`,
          t`'Badly' carries the idea of bad, but it is an adverb, and the gap before 'food' needs an adjective. So the word is inferior.`,
        ],
      },
    },
    {
      id: "C01-Q2",
      source: { kind: "authored" },
      stem: t`Choose the word that best fills blank (2) in this passage. 'For centuries, millets such as ragi and jowar were among the main grains of the Deccan. They can grow on poor soil and need little water. After the 1960s, however, many farmers turned to rice and wheat, which the government bought at fixed prices. Millets came to be seen as ____ (1) food. Today that view is changing: doctors point out that millets are rich in fibre and minerals, and city families have begun to buy ragi flour again. Farmers in dry districts, too, now value millets as a ____ (2) crop, because a crop that needs little water can survive a weak monsoon.'`,
      verify: { kind: "value", inputs: {  }, params: { q: "millet_crop" } },
      options: [
        { key: "A", text: t`risky`, correct: false, misconceptionId: "C01-M3", value: "risky" },
        { key: "B", text: t`lowly`, correct: false, misconceptionId: "C01-M6", value: "lowly" },
        { key: "C", text: t`forgotten`, correct: false, misconceptionId: "C01-M2", value: "forgotten" },
        { key: "D", text: t`hardy`, correct: true, value: "hardy" },
      ],
      solution: {
        steps: [
          t`The reason follows 'because': a crop that needs little water can survive a weak monsoon.`,
          t`A crop that survives hard conditions is **hardy**, and 'too' shows the farmers share the new, approving view.`,
          t`'Risky' contradicts the reason; 'lowly' looks down on the crop in a sentence where farmers 'value' it.`,
          t`'Forgotten' carries on the old view after the passage has turned. So the word is hardy.`,
        ],
      },
    },
    {
      id: "C01-Q3",
      source: { kind: "authored" },
      stem: t`Choose the word that best fills blank (1) in this passage. 'Every monsoon, the roads of our town see more accidents, because rain hides the potholes and makes the surface slippery. This year the traffic police decided to act before the rains came. In May, officers visited schools and colleges, asking students to pay ____ (1) to speed limits and always to wear a helmet. Many people expected the campaign to make little difference. In fact, its effect was ____ (2): between June and September, accidents fell by a third. The officers give the credit to the students, who carried the message home to their parents.'`,
      verify: { kind: "value", inputs: {  }, params: { q: "pay" } },
      options: [
        { key: "A", text: t`attention`, correct: true, value: "attention" },
        { key: "B", text: t`fines`, correct: false, misconceptionId: "C01-M7", value: "fines" },
        { key: "C", text: t`notice`, correct: false, misconceptionId: "C01-M5", value: "notice" },
        { key: "D", text: t`careful`, correct: false, misconceptionId: "C01-M4", value: "careful" },
      ],
      solution: {
        steps: [
          t`The partner word is 'pay ... to': we **pay attention to** something.`,
          t`'Notice' goes with take (take notice of), not pay; 'careful' is an adjective, and the gap after 'pay' needs a noun.`,
          t`'Fines' does go with 'pay' in a traffic passage, but nobody pays fines to speed limits. So the word is attention.`,
        ],
      },
    },
    {
      id: "C01-Q4",
      source: { kind: "authored" },
      stem: t`Choose the word that best fills blank (2) in this passage. 'Every monsoon, the roads of our town see more accidents, because rain hides the potholes and makes the surface slippery. This year the traffic police decided to act before the rains came. In May, officers visited schools and colleges, asking students to pay ____ (1) to speed limits and always to wear a helmet. Many people expected the campaign to make little difference. In fact, its effect was ____ (2): between June and September, accidents fell by a third. The officers give the credit to the students, who carried the message home to their parents.'`,
      verify: { kind: "value", inputs: {  }, params: { q: "effect" } },
      options: [
        { key: "A", text: t`slight`, correct: false, misconceptionId: "C01-M2", value: "slight" },
        { key: "B", text: t`alarming`, correct: false, misconceptionId: "C01-M6", value: "alarming" },
        { key: "C", text: t`striking`, correct: true, value: "striking" },
        { key: "D", text: t`damaging`, correct: false, misconceptionId: "C01-M7", value: "damaging" },
      ],
      solution: {
        steps: [
          t`'Many people expected the campaign to make little difference. In fact' turns against that expectation.`,
          t`The colon brings the proof: accidents fell by a third, a large and welcome result. So the effect was **striking**.`,
          t`'Slight' carries the expectation on, ignoring 'In fact'; 'alarming' is strong but means causing worry, which suits bad news; 'damaging' is an accident word that contradicts the fall.`,
        ],
      },
    },
    {
      id: "C01-Q5",
      source: { kind: "authored" },
      stem: t`Choose the word that best fills blank (1) in this passage. 'When Meena Jadhav came back to her village near Nashik as a young teacher, it had no school for girls. Families said that girls did not need to read. She did not argue; instead, she taught their daughters for free on her own veranda. When the panchayat refused her a room, she was ____ (1). She wrote to the district office every month for two years, until a classroom was built. Today the school has three hundred pupils, and many of its first girls have become teachers themselves. In the village, the old belief that girls need not read has ____ (2).'`,
      verify: { kind: "value", inputs: {  }, params: { q: "teacher" } },
      options: [
        { key: "A", text: t`determined`, correct: true, value: "determined" },
        { key: "B", text: t`obstinate`, correct: false, misconceptionId: "C01-M6", value: "obstinate" },
        { key: "C", text: t`discouraged`, correct: false, misconceptionId: "C01-M1", value: "discouraged" },
        { key: "D", text: t`persistence`, correct: false, misconceptionId: "C01-M4", value: "persistence" },
      ],
      solution: {
        steps: [
          t`The next sentence shows how she took the refusal: she wrote every month for two years, until a classroom was built.`,
          t`The passage admires her, so the word must be approving: **determined**.`,
          t`'Discouraged' fits its own sentence but clashes with the next; 'obstinate' has the sense of not giving way, but it blames.`,
          t`'Persistence' is a noun: she was persistent, not persistence. So the word is determined.`,
        ],
      },
    },
    {
      id: "C01-Q6",
      source: { kind: "authored" },
      stem: t`Choose the word that best fills blank (2) in this passage. 'When Meena Jadhav came back to her village near Nashik as a young teacher, it had no school for girls. Families said that girls did not need to read. She did not argue; instead, she taught their daughters for free on her own veranda. When the panchayat refused her a room, she was ____ (1). She wrote to the district office every month for two years, until a classroom was built. Today the school has three hundred pupils, and many of its first girls have become teachers themselves. In the village, the old belief that girls need not read has ____ (2).'`,
      verify: { kind: "value", inputs: {  }, params: { q: "belief" } },
      options: [
        { key: "A", text: t`graduated`, correct: false, misconceptionId: "C01-M7", value: "graduated" },
        { key: "B", text: t`faded`, correct: true, value: "faded" },
        { key: "C", text: t`spread`, correct: false, misconceptionId: "C01-M2", value: "spread" },
        { key: "D", text: t`expired`, correct: false, misconceptionId: "C01-M5", value: "expired" },
      ],
      solution: {
        steps: [
          t`The passage moves from 'Families said that girls did not need to read' to 'Today ... many of its first girls have become teachers'.`,
          t`So the old belief has weakened and almost gone: it has **faded**.`,
          t`'Spread' ignores the move from then to today; a belief does not 'expire', as a document or a deadline does.`,
          t`'Graduated' is a school word with no sense for a belief. So the word is faded.`,
        ],
      },
    },
  ],
};
