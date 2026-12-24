import type { Concept } from "../../../types.ts";

const t = String.raw;

export const c03: Concept = {
  id: "C03",
  status: "approved",
  hook: {
    prompt: t`NDA 2025 asked which word in a passage means 'come to be known'. The answer sat in this line: 'Only after a considerable period of contact does it **transpire** that the speech is so different that it has to be considered a different language.' Most students know transpire as 'happen'. Why does that sense not fit here?`,
    reveal: t`Put 'happen' in its place and the line says the speech becomes different only after long contact, yet it was different all along. What comes later is that the investigators find out. So transpire here means 'come to be known', the answer NDA set. The sentence chose the sense, not the meaning most students learnt first.`,
  },
  explanation: {
    intuition: [
      t`A **word in context** question asks what a word means in one sentence of a passage.`,
      t`NDA words it as 'X here means', 'X as used in the passage' or 'which word in the passage means Y'.`,
      t`Most common words have several senses, and the sentence uses only one of them.`,
      t`The usual trap is an option that gives the word's commonest meaning.`,
      t`So don't answer from memory: put each option in the word's place.`,
      t`Keep the one that leaves the sentence's meaning unchanged.`,
    ],
    formal: [
      {
        title: "One word, several senses",
        points: [
          t`A dictionary lists a word's senses one after another; the first one you learnt is only one of them.`,
          t`In a passage, the word carries the one sense its sentence needs.`,
          t`'The collector promised to **address** the water shortage' means deal with it, not speak to it.`,
          t`'The river leaves **fine** sand on its banks' means sand of very small grains, not good sand.`,
          t`'The army **engaged** the enemy at dawn' means began fighting them, not employed them.`,
          t`So 'as used in the passage' means: find this sentence's sense, not the word's best-known one.`,
        ],
      },
      {
        title: "The method in four steps",
        points: [
          t`**Step 1:** find the word and read its whole sentence, with the sentences just before and after it.`,
          t`**Step 2:** before looking at the options, say in your own words what the sentence needs there.`,
          t`**Step 3:** put each option in the word's place and read the sentence again.`,
          t`**Step 4:** keep the option that leaves the sentence saying what it said before.`,
          t`Strike out each other option for a reason you can name.`,
          t`Example: 'Her **novel** plan surprised the council': 'book' cannot describe a plan, but 'new and unusual' keeps the meaning.`,
        ],
      },
      {
        title: "Clues around the word",
        points: [
          t`**A gloss**, a nearby phrase that explains the word: 'the talk was **dry**: all figures, not one story' means dull.`,
          t`**A contrast:** but, though and far from turn the sense round.`,
          t`'The old house was **sound**, though it looked battered' means strong and undamaged.`,
          t`**A result:** so and as a result link the word to what follows from it.`,
          t`'The boat was made **fast** to the post, so it could not drift' means firmly tied.`,
          t`**The part of speech:** in 'we will **bear** the cost', bear is a verb, so the animal is ruled out.`,
        ],
      },
      {
        title: "Trap 1: the commonest meaning",
        points: [
          t`Word items often include the word's commonest meaning as a wrong option.`,
          t`It looks right because it is a real meaning of the word.`,
          t`Test it like any other option: put it in the word's place and read the sentence.`,
          t`If the sentence turns odd or says something new, the passage uses another sense.`,
          t`Other real senses of the word face the same test; only one survives.`,
          t`A noun's sense cannot fit a word used as a verb or adjective, so check the part of speech.`,
        ],
      },
      {
        title: "Trap 2: near misses",
        points: [
          t`**Reads well, means something else:** a sensible sentence on the topic can still change what the passage says.`,
          t`Check such an option against the lines around the word, which often explain it.`,
          t`**A look-alike:** *adapt* (change to suit) is not *adopt* (take up); read the word letter by letter.`,
          t`**A phrase read word by word:** a **standing army** is kept ready even in peace; its soldiers need not be standing.`,
          t`**The neighbour's meaning:** in 'a **bitter** wind', bitter means sharply cold; 'moving air' is what wind already says.`,
          t`The answer must mean the tested word itself, as this sentence uses it.`,
        ],
      },
      {
        title: "Which word means this?",
        points: [
          t`NDA also turns the question round: 'Which word in the passage means Y?'`,
          t`Look first at the passage's words of the same part of speech as Y.`,
          t`Put Y in each one's place and read the sentence: the answer leaves its meaning unchanged.`,
          t`The answer is often a word you know, used in a sense you don't expect.`,
          t`The trap is a word whose usual meaning is Y, though its sentence uses another sense.`,
        ],
      },
    ],
    worked: {
      prompt: t`'The new bridge over the river was opened in March. Before work could begin, the engineers had to check the force of the current with a stone wall upstream. At the opening, the head of the village council moved a vote of thanks to the workers, and the district paid each of them a bonus.' Which word in the passage means 'proposed formally'? (a) opened (b) check (c) moved (d) paid`,
      steps: [
        t`'Proposed formally' is a verb, and so are all four options: test each in its own sentence.`,
        t`'The new bridge was proposed formally in March' reads well, but the passage speaks of its opening: it was built and in use.`,
        t`'Had to propose formally the force of the current' makes no sense, and 'paid each of them a bonus' is about money.`,
        t`'Moved a vote of thanks' keeps its meaning: in a meeting, to **move** something is to propose it formally.`,
        t`So (c). Knowing moved only as 'changed place' would hide the answer.`,
      ],
      answer: t`(c) moved`,
    },
    visualSpec: t`A sentence card with the tested word as a slot: the student drags each option into the slot, and the sentence's meaning, read aloud beside it, stays the same or visibly changes.`,
  },
  misconceptions: [
    {
      id: "C03-M1",
      mistake: "Takes the word's commonest meaning, the one learnt first (seize for arrest, watch for observe, gives orders for commands, utter for sheer, lasting a moment for minute), though the sentence needs another sense.",
      remediation: "A word in a passage means what its sentence needs. Put the commonest meaning in the word's place: if the sentence turns odd or says something else, the passage uses another sense.",
      fallback: { kind: "none" },
    },
    {
      id: "C03-M2",
      mistake: "Picks an option that makes a sensible sentence on the passage's topic but changes what it says (track the spread, discuss the rules, closes off the valley, floating particles, a speech that made her famous); checks only that the sentence reads well.",
      remediation: "Reading well is not enough: the option must leave the sentence saying the same thing. Check it against the lines around the word, which often explain it.",
      fallback: { kind: "none" },
    },
    {
      id: "C03-M3",
      mistake: "Takes the meaning of a word that looks or sounds like the tested one (commends, which means praises, for commands).",
      remediation: "Read the word letter by letter. Commands (gives orders to, or looks out over) is not commends (praises); a look-alike's meaning is never the answer.",
      fallback: { kind: "ext", topic: "confusable words" },
    },
    {
      id: "C03-M4",
      mistake: "Picks another real sense of the word that this sentence does not allow (arrest as in 'arrest attention', observe as remark, minute as carefully detailed, sheer as in 'sheer silk', maiden as in 'maiden name').",
      remediation: "A word can have several real senses, but only one fits this sentence. Test each sense in the word's place and keep the one that fits the sentence and its neighbours. Maiden alone can mean unmarried (a maiden aunt, a maiden name), but in maiden speech it means first.",
      fallback: { kind: "none" },
    },
    {
      id: "C03-M5",
      mistake: "Reads a fixed phrase word by word, giving each word its everyday sense (a maiden speech as one made by a young woman).",
      remediation: "Some phrases mean more than their words. A maiden speech is a member's first speech in the House, as a maiden voyage is a ship's first; learn such a phrase as one unit.",
      fallback: { kind: "none" },
    },
    {
      id: "C03-M6",
      mistake: "Gives the meaning of the noun the word describes instead of the word itself (made of bare rock, which describes cliffs, for sheer).",
      remediation: "The answer must mean the tested word alone. Sheer tells how the cliffs fall, almost straight down; that cliffs are rock is what the noun already says.",
      fallback: { kind: "none" },
    },
  ],
  items: [
    {
      id: "C03-Q1",
      source: { kind: "authored" },
      stem: t`Read the passage and answer the item that follows it, based only on the passage. 'One monsoon, cholera broke out in a village near Nashik, and the district doctor acted quickly. The wells were treated with bleaching powder, and every family was told to boil its drinking water. These steps helped to arrest the spread of the disease: within a fortnight no new case was being reported. The doctor also asked the villagers to observe a few simple rules: wash your hands before meals, keep food covered, and do not bathe in the stream where the sick had bathed. Most families kept to these rules strictly, and the village stayed free of the disease.' In the sentence 'These steps helped to arrest the spread of the disease: within a fortnight no new case was being reported', the word **arrest** means`,
      verify: { kind: "value", inputs: {  }, params: { q: "arrest" } },
      options: [
        { key: "A", text: t`attract`, correct: false, misconceptionId: "C03-M4", value: "attract" },
        { key: "B", text: t`halt`, correct: true, value: "halt" },
        { key: "C", text: t`seize`, correct: false, misconceptionId: "C03-M1", value: "seize" },
        { key: "D", text: t`track`, correct: false, misconceptionId: "C03-M2", value: "track" },
      ],
      solution: {
        steps: [
          t`The line: 'These steps helped to arrest the spread of the disease: within a fortnight no new case was being reported.'`,
          t`So the steps stopped the spread: arrest here means halt.`,
          t`'Seize' is the police sense, which a spread cannot take; treating wells does not 'track' a disease; 'attract' is the sense in 'arrest attention'.`,
        ],
      },
    },
    {
      id: "C03-Q2",
      source: { kind: "authored" },
      stem: t`Read the passage and answer the item that follows it, based only on the passage. 'One monsoon, cholera broke out in a village near Nashik, and the district doctor acted quickly. The wells were treated with bleaching powder, and every family was told to boil its drinking water. These steps helped to arrest the spread of the disease: within a fortnight no new case was being reported. The doctor also asked the villagers to observe a few simple rules: wash your hands before meals, keep food covered, and do not bathe in the stream where the sick had bathed. Most families kept to these rules strictly, and the village stayed free of the disease.' In the sentence 'The doctor also asked the villagers to observe a few simple rules', the word **observe** means`,
      verify: { kind: "value", inputs: {  }, params: { q: "observe" } },
      options: [
        { key: "A", text: t`remark`, correct: false, misconceptionId: "C03-M4", value: "remark" },
        { key: "B", text: t`discuss`, correct: false, misconceptionId: "C03-M2", value: "discuss" },
        { key: "C", text: t`watch`, correct: false, misconceptionId: "C03-M1", value: "watch" },
        { key: "D", text: t`follow`, correct: true, value: "follow" },
      ],
      solution: {
        steps: [
          t`The rules come after the colon, and the next line says 'Most families kept to these rules strictly'.`,
          t`So observe here means follow.`,
          t`'Watch' is the commonest sense; to 'discuss' rules is not to keep to them; 'remark' is the sense in 'It is late, she observed'.`,
        ],
      },
    },
    {
      id: "C03-Q3",
      source: { kind: "authored" },
      stem: t`Read the passage and answer the item that follows it, based only on the passage. 'From its hilltop, the old fort commands the whole valley, so its guards could see an enemy army a full day before it arrived. The cliffs below its walls are sheer, dropping straight down to the fields without a ledge or a slope, and a single narrow path winds up to the main gate. Attackers on that path could climb only two side by side, in full view of the archers above. In three hundred years the fort is said to have fallen only once, when a traitor opened the gate at night.' In the sentence 'From its hilltop, the old fort commands the whole valley', the word **commands** means`,
      verify: { kind: "value", inputs: {  }, params: { q: "commands" } },
      options: [
        { key: "A", text: t`looks out over`, correct: true, value: "wide_view_over" },
        { key: "B", text: t`speaks well of`, correct: false, misconceptionId: "C03-M3", value: "speaks_well_of" },
        { key: "C", text: t`closes off`, correct: false, misconceptionId: "C03-M2", value: "closes_off" },
        { key: "D", text: t`gives orders to`, correct: false, misconceptionId: "C03-M1", value: "gives_orders_to" },
      ],
      solution: {
        steps: [
          t`The line goes on: 'so its guards could see an enemy army a full day before it arrived'.`,
          t`The result is about seeing, so commands here means looks out over.`,
          t`A fort gives no orders; 'speaks well of' is the meaning of commends; 'closes off' would not explain what the guards could see.`,
        ],
      },
    },
    {
      id: "C03-Q4",
      source: { kind: "authored" },
      stem: t`Read the passage and answer the item that follows it, based only on the passage. 'From its hilltop, the old fort commands the whole valley, so its guards could see an enemy army a full day before it arrived. The cliffs below its walls are sheer, dropping straight down to the fields without a ledge or a slope, and a single narrow path winds up to the main gate. Attackers on that path could climb only two side by side, in full view of the archers above. In three hundred years the fort is said to have fallen only once, when a traitor opened the gate at night.' In the sentence 'The cliffs below its walls are sheer, dropping straight down to the fields without a ledge or a slope', the word **sheer** means`,
      verify: { kind: "value", inputs: {  }, params: { q: "sheer" } },
      options: [
        { key: "A", text: t`complete and utter`, correct: false, misconceptionId: "C03-M1", value: "complete_utter" },
        { key: "B", text: t`made of bare rock`, correct: false, misconceptionId: "C03-M6", value: "bare_rock" },
        { key: "C", text: t`almost vertical`, correct: true, value: "almost_vertical" },
        { key: "D", text: t`thin and fine`, correct: false, misconceptionId: "C03-M4", value: "thin_fine" },
      ],
      solution: {
        steps: [
          t`The sentence explains the word itself: the cliffs are sheer, 'dropping straight down to the fields'.`,
          t`So sheer here means almost vertical.`,
          t`'Complete and utter' is the sense in 'sheer luck'; 'thin and fine' is the sense in 'sheer silk'; bare rock describes cliffs, not sheer.`,
        ],
      },
    },
    {
      id: "C03-Q5",
      source: { kind: "authored" },
      stem: t`Read the passage and answer the item that follows it, based only on the passage. 'Each winter a grey haze settles over the cities of the northern plains. It is made of minute particles of dust and smoke, far finer than grains of sand, and they slip deep into the lungs of anyone who breathes them. In her maiden speech in the Lok Sabha, given a week after she took her seat, a new member from the region called the haze a grave danger to children. She asked for cleaner buses, for a ban on burning rubbish in the open, and for the crop stubble in nearby states to be put to other uses.' In the sentence 'It is made of minute particles of dust and smoke, far finer than grains of sand', the word **minute** means`,
      verify: { kind: "value", inputs: {  }, params: { q: "minute" } },
      options: [
        { key: "A", text: t`floating`, correct: false, misconceptionId: "C03-M2", value: "floating" },
        { key: "B", text: t`lasting a moment`, correct: false, misconceptionId: "C03-M1", value: "lasting_a_moment" },
        { key: "C", text: t`very small`, correct: true, value: "very_small" },
        { key: "D", text: t`carefully detailed`, correct: false, misconceptionId: "C03-M4", value: "carefully_detailed" },
      ],
      solution: {
        steps: [
          t`The words after it explain it: the particles are 'far finer than grains of sand'.`,
          t`So minute (said my-NEWT) here means very small.`,
          t`'Lasting a moment' borrows the noun minute (sixty seconds, a moment); the adjective minute has no time sense; 'floating' reads well but is not the word's sense; 'carefully detailed' is the sense in 'a minute inspection'.`,
        ],
      },
    },
    {
      id: "C03-Q6",
      source: { kind: "authored" },
      stem: t`Read the passage and answer the item that follows it, based only on the passage. 'Each winter a grey haze settles over the cities of the northern plains. It is made of minute particles of dust and smoke, far finer than grains of sand, and they slip deep into the lungs of anyone who breathes them. In her maiden speech in the Lok Sabha, given a week after she took her seat, a new member from the region called the haze a grave danger to children. She asked for cleaner buses, for a ban on burning rubbish in the open, and for the crop stubble in nearby states to be put to other uses.' In the sentence 'In her maiden speech in the Lok Sabha, given a week after she took her seat, a new member from the region called the haze a grave danger to children', her **maiden speech** is`,
      verify: { kind: "value", inputs: {  }, params: { q: "maiden" } },
      options: [
        { key: "A", text: t`a speech made by a young woman`, correct: false, misconceptionId: "C03-M5", value: "as_young_woman" },
        { key: "B", text: t`the first she made in the House`, correct: true, value: "first_in_house" },
        { key: "C", text: t`the one that made her famous`, correct: false, misconceptionId: "C03-M2", value: "made_her_famous" },
        { key: "D", text: t`one made before her marriage`, correct: false, misconceptionId: "C03-M4", value: "before_marriage" },
      ],
      solution: {
        steps: [
          t`A maiden speech is a member's first speech in the House, just as a maiden voyage is a ship's first.`,
          t`The line fits: she gave it 'a week after she took her seat'. So it was the first she made in the House.`,
          t`Read word by word, maiden suggests a young woman; maiden can mean unmarried, as in 'maiden name', but not in this phrase; no line says the speech made her famous.`,
        ],
      },
    },
  ],
};
