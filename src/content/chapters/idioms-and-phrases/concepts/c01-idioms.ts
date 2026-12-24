import type { Concept } from "../../../types.ts";

const t = String.raw;

export const c01: Concept = {
  id: "C01",
  status: "approved",
  hook: {
    prompt: t`NDA asked **sit on the fence** in 2022, 2023 and 2024. 'When his two friends quarrelled, Arjun sat on the fence.' Did Arjun avoid meeting them, wait patiently, avoid taking sides, or hide from them?`,
    reveal: t`He avoided taking sides. Someone sitting on a fence is on neither side of it, and the quarrel has set up two sides. Read as one unit and tested in the sentence, only that option fits. The idiom also means delaying a decision: the 2022 and 2024 papers keyed 'to be undecided' and 'to delay making a decision'.`,
  },
  explanation: {
    intuition: [
      t`An **idiom** is a fixed group of words whose meaning is not the sum of its words.`,
      t`To **bell the cat** is to take on a risky task for the good of everyone.`,
      t`It comes from an old fable: the mice agree to hang a bell on the cat, but no mouse dares to.`,
      t`The words are largely fixed: 'bell the dog' or 'ring the cat' loses the meaning.`,
      t`The picture in the words is at most a hint; learn the meaning as a whole, like a single word.`,
      t`NDA papers give an idiom with four meanings, or a sentence with the idiom in bold.`,
    ],
    formal: [
      {
        title: "Four steps to the meaning",
        points: [
          t`**Step 1:** read the idiom as one unit and strike out the literal reading; it is a very common trap.`,
          t`**Step 2:** find the sentence's clues: the situation, linking words like but, so and because, and the tone.`,
          t`**Step 3:** put each option in place of the idiom and read the whole sentence again.`,
          t`**Step 4:** keep the one option that fits every word of the sentence.`,
          t`Example: 'Ravi had worked late all week, so on Friday he **called it a day** at four.'`,
          t`The clue 'so', after a tiring week, points to 'stopped work for the day'; 'named the day' is the literal trap.`,
        ],
      },
      {
        title: "Traps in the options",
        points: [
          t`**The literal reading:** to **make no bones about** something is to say it openly; no bones are involved.`,
          t`**The opposite sense:** to **turn a blind eye** is to ignore wrongdoing on purpose, not to watch it closely.`,
          t`**A look-alike idiom:** to **eat like a bird** is to eat very little; to **eat like a horse** is to eat a lot.`,
          t`**One word's mood:** a **dark horse** is a little-known person who does unexpectedly well (or who hides a surprising talent), not a wicked person.`,
          t`**The wrong degree:** **under the weather** means feeling a little unwell, not seriously ill.`,
          t`**Topic without the clue:** an option may suit the sentence's subject yet clash with one of its details.`,
        ],
      },
      {
        title: "Effort and difficulty",
        points: [
          t`**bite off more than you can chew**: take on more than you can manage.`,
          t`**fight tooth and nail**: fight or try very hard to get something.`,
          t`**a piece of cake**: something very easy to do.`,
          t`**walk a tightrope**: act very carefully in a tricky situation.`,
          t`**pull your socks up**: improve your work or behaviour.`,
          t`**take the bull by the horns**: face a difficulty boldly and directly.`,
        ],
      },
      {
        title: "Money",
        points: [
          t`**be in the red**: be in debt or overdrawn, or (of a business) be losing money; **in the black** is the opposite.`,
          t`**the lion's share**: the largest part of something.`,
          t`**penny-wise and pound-foolish**: careful with small sums but careless with large ones.`,
          t`**play ducks and drakes with** money: waste it recklessly; papers also write 'make ducks and drakes of'.`,
          t`**grease someone's palm**: bribe them.`,
          t`**feather one's nest**: grow rich, often unfairly, through one's job or position.`,
        ],
      },
      {
        title: "Speech and secrecy",
        points: [
          t`**spill the beans**: reveal a secret.`,
          t`**beat about the bush** (or around the bush): avoid coming to the point.`,
          t`**call a spade a spade**: speak plainly, even bluntly.`,
          t`**straight from the horse's mouth**: from the person directly involved, so reliable.`,
          t`**bite your tongue**: stop yourself from saying something.`,
          t`**the gift of the gab**: the ability to speak easily and persuasively.`,
        ],
      },
      {
        title: "Failure and trouble",
        points: [
          t`**back to the drawing board**: start again, because a plan has failed.`,
          t`**a damp squib**: something expected to impress that turns out a let-down.`,
          t`**open a Pandora's box**: start something that causes many new problems.`,
          t`**fish in troubled waters**: profit from other people's trouble or confusion.`,
          t`**at sixes and sevens**: in confusion and disorder.`,
          t`**at one's wits' end** (papers often print *wit's end*): so worried or puzzled that one does not know what to do next.`,
        ],
      },
      {
        title: "Time and timing",
        points: [
          t`**once in a blue moon**: very rarely.`,
          t`**at the eleventh hour**: at the last possible moment.`,
          t`**a stitch in time saves nine**: acting early saves much bigger trouble later.`,
          t`**nip something in the bud**: stop it at the very start.`,
          t`**on the spur of the moment**: suddenly, without planning.`,
          t`**don't count your chickens before they hatch**: don't count on a result before it has happened.`,
        ],
      },
    ],
    worked: {
      prompt: t`'The new manager wanted to **nip the problem in the bud**, so he met the two unhappy workers on his very first day.' Does it mean (a) stop it at the very start, (b) let it grow and see, (c) cut a flower off a plant, or (d) solve it slowly over months?`,
      steps: [
        t`Read **nip in the bud** as one unit: no plant is involved, so (c), the literal reading, goes first.`,
        t`The clues are 'wanted to' and 'on his very first day': he acted early.`,
        t`Put (b) in: letting the problem grow clashes with acting on day one; it is the opposite sense.`,
        t`Put (d) in: 'slowly over months' clashes with 'his very first day'.`,
        t`Only (a) fits every word: he wanted to stop the problem at the very start.`,
      ],
      answer: t`(a) stop it at the very start`,
    },
    visualSpec: t`A sentence card: the student drags each option into the idiom's place, and any word of the sentence that clashes with it lights up.`,
  },
  misconceptions: [
    {
      id: "C01-M1",
      mistake: "Reads the idiom word by word, as if it described the scene its words paint (a dish of beans, a stormy river, real knives).",
      remediation: "An idiom's meaning is not the sum of its words. Read it as one unit; the literal scene is a common wrong option.",
      fallback: { kind: "none" },
    },
    {
      id: "C01-M2",
      mistake: "Takes the opposite of the idiom's sense (keeping quiet for spill the beans, profit for in the red, often for once in a blue moon, a hit for a damp squib).",
      remediation: "Check the tone the sentence sets: is it good news or bad? The opposite of the right meaning is a planted trap, and the clues rule it out.",
      fallback: { kind: "none" },
    },
    {
      id: "C01-M3",
      mistake: "Gives the meaning of a look-alike idiom that shares a word: full of beans, red tape, pour oil on troubled waters, cloak and dagger.",
      remediation: "Idioms that share a word can mean quite different things. Learn each as a whole phrase, and test the meaning in the sentence.",
      fallback: { kind: "none" },
    },
    {
      id: "C01-M4",
      mistake: "Builds the meaning from one word's everyday mood: red for anger, blue for sadness, damp for tears.",
      remediation: "One word does not carry an idiom. Read the whole phrase, then let the sentence's clues decide.",
      fallback: { kind: "none" },
    },
    {
      id: "C01-M5",
      mistake: "Gets the idiom's strength wrong: reads hardly ever as never, or bitter enmity as a mild quarrel.",
      remediation: "Idioms carry a degree. Once in a blue moon is hardly ever, not never; at daggers drawn is bitter hostility, not a friendly quarrel.",
      fallback: { kind: "none" },
    },
    {
      id: "C01-M6",
      mistake: "Picks a meaning that suits the sentence's topic (a strike, a film's release) but clashes with one of its details.",
      remediation: "Put the option in the sentence and read every word. A meaning that clashes with any detail is wrong, however well it suits the topic.",
      fallback: { kind: "none" },
    },
  ],
  items: [
    {
      id: "C01-Q1",
      source: { kind: "pyqvault-practice", ref: "nda/idioms-and-phrases/2023 Apr 719aa591" },
      stem: t`At dinner, little Ishaan **spilt the beans** about the surprise party we had planned for Dadi. The phrase in bold means he`,
      verify: { kind: "value", inputs: {  }, params: { q: "beans" } },
      options: [
        { key: "A", text: t`kept quiet about it`, correct: false, misconceptionId: "C01-M2", value: "kept_quiet" },
        { key: "B", text: t`gave away the secret`, correct: true, value: "let_out_secret" },
        { key: "C", text: t`knocked over a dish of beans`, correct: false, misconceptionId: "C01-M1", value: "knocked_over_beans" },
        { key: "D", text: t`was lively and full of energy`, correct: false, misconceptionId: "C01-M3", value: "lively_energetic" },
      ],
      solution: {
        steps: [
          t`**Spill the beans** means to reveal a secret; no food is involved.`,
          t`The clue is 'about the surprise party': a surprise is a secret, and Ishaan let it out.`,
          t`'Full of beans', a look-alike idiom, means lively; it is not this one.`,
          t`So he gave away the secret.`,
        ],
      },
    },
    {
      id: "C01-Q2",
      source: { kind: "pyqvault-practice", ref: "nda/idioms-and-phrases/2022 Sep 71118350" },
      stem: t`After two poor harvests, the farmers' cooperative **was in the red**, so the bank refused it a new loan. The phrase in bold means the cooperative`,
      verify: { kind: "value", inputs: {  }, params: { q: "red" } },
      options: [
        { key: "A", text: t`was making a big profit`, correct: false, misconceptionId: "C01-M2", value: "big_profit" },
        { key: "B", text: t`was angry and ready to protest`, correct: false, misconceptionId: "C01-M4", value: "angry_protest" },
        { key: "C", text: t`was held up by paperwork`, correct: false, misconceptionId: "C01-M3", value: "held_up_paperwork" },
        { key: "D", text: t`was in debt`, correct: true, value: "in_debt" },
      ],
      solution: {
        steps: [
          t`**Be in the red** means to be in debt, owing money to the bank.`,
          t`The clues agree: two poor harvests, and a bank that will not lend more.`,
          t`Red here is not anger, and 'red tape' is a different idiom, about official delay.`,
          t`So the cooperative was in debt.`,
        ],
      },
    },
    {
      id: "C01-Q3",
      source: { kind: "pyqvault-practice", ref: "nda/idioms-and-phrases/2022 Apr 1f377121" },
      stem: t`My uncle lives far away in Leh, so we see him **once in a blue moon**. The phrase in bold means`,
      verify: { kind: "value", inputs: {  }, params: { q: "blue_moon" } },
      options: [
        { key: "A", text: t`hardly ever`, correct: true, value: "hardly_ever" },
        { key: "B", text: t`only when we feel low`, correct: false, misconceptionId: "C01-M4", value: "when_feeling_low" },
        { key: "C", text: t`never at all`, correct: false, misconceptionId: "C01-M5", value: "never_at_all" },
        { key: "D", text: t`quite often`, correct: false, misconceptionId: "C01-M2", value: "quite_often" },
      ],
      solution: {
        steps: [
          t`**Once in a blue moon** means very rarely.`,
          t`The clue 'lives far away' explains rare visits, and 'we see him' rules out never.`,
          t`Blue here does not mean sad.`,
          t`So it means hardly ever.`,
        ],
      },
    },
    {
      id: "C01-Q4",
      source: { kind: "pyqvault-practice", ref: "nda/idioms-and-phrases/2018 Sep 75d1e8a3" },
      stem: t`During the transport strike, a few traders **fished in troubled waters**, selling milk at three times its usual price. The phrase in bold means they`,
      verify: { kind: "value", inputs: {  }, params: { q: "fish" } },
      options: [
        { key: "A", text: t`calmed the angry crowd`, correct: false, misconceptionId: "C01-M3", value: "calmed_crowd" },
        { key: "B", text: t`went fishing in a stormy river`, correct: false, misconceptionId: "C01-M1", value: "went_fishing" },
        { key: "C", text: t`made money out of the trouble`, correct: true, value: "made_money_from_trouble" },
        { key: "D", text: t`joined the strikers' protest`, correct: false, misconceptionId: "C01-M6", value: "joined_protest" },
      ],
      solution: {
        steps: [
          t`**Fish in troubled waters** means to profit from other people's trouble or confusion.`,
          t`The clue is the detail: selling milk at three times its usual price during a strike.`,
          t`Calming a quarrel is a different idiom, 'pour oil on troubled waters'.`,
          t`So they made money out of the trouble.`,
        ],
      },
    },
    {
      id: "C01-Q5",
      source: { kind: "pyqvault-practice", ref: "nda/idioms-and-phrases/practice e47c2396" },
      stem: t`The new film was promoted for months, but on its release it proved **a damp squib**. The phrase in bold means`,
      verify: { kind: "value", inputs: {  }, params: { q: "squib" } },
      options: [
        { key: "A", text: t`a huge hit that filled every hall`, correct: false, misconceptionId: "C01-M2", value: "huge_hit" },
        { key: "B", text: t`a let-down that failed to excite`, correct: true, value: "let_down" },
        { key: "C", text: t`a sad story that made people weep`, correct: false, misconceptionId: "C01-M4", value: "sad_story" },
        { key: "D", text: t`a quiet release with no publicity`, correct: false, misconceptionId: "C01-M6", value: "quiet_release" },
      ],
      solution: {
        steps: [
          t`**A damp squib** is something expected to impress that turns out a let-down; a squib is a small firework, and a damp one fails to go off.`,
          t`The clue is 'promoted for months, but': the 'but' turns high hopes into disappointment.`,
          t`Damp here has nothing to do with tears, and 'promoted for months' rules out a quiet release.`,
          t`So it means a let-down that failed to excite.`,
        ],
      },
    },
    {
      id: "C01-Q6",
      source: { kind: "pyqvault-practice", ref: "nda/idioms-and-phrases/practice 8de9f998" },
      stem: t`Since the quarrel over their father's land, the two brothers have been **at daggers drawn**; they will not even attend the same wedding. The phrase in bold means`,
      verify: { kind: "value", inputs: {  }, params: { q: "daggers" } },
      options: [
        { key: "A", text: t`in a mild, friendly quarrel`, correct: false, misconceptionId: "C01-M5", value: "mild_quarrel" },
        { key: "B", text: t`plotting in secret like spies`, correct: false, misconceptionId: "C01-M3", value: "plotting_secretly" },
        { key: "C", text: t`carrying knives to guard themselves`, correct: false, misconceptionId: "C01-M1", value: "carrying_knives" },
        { key: "D", text: t`bitterly hostile to each other`, correct: true, value: "bitterly_hostile" },
      ],
      solution: {
        steps: [
          t`**At daggers drawn** means bitterly hostile, as if ready to fight.`,
          t`The clue 'will not even attend the same wedding' shows deep hostility, not a mild quarrel.`,
          t`No real knives are meant, and 'cloak and dagger', about secret plotting, is a different idiom.`,
          t`So the brothers are bitterly hostile to each other.`,
        ],
      },
    },
  ],
};
